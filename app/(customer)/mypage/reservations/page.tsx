import SectionHeading from "@/components/SectionHeading";
import AccountInfo from "@/components/user/AccountInfo"

export default function Page() {
  return (
    <div>
      <SectionHeading
        eyebrow="Reservations"
        title="予約一覧"
        description="過去の予約や今後の予約を確認できます。"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <AccountInfo />
      </div>
    </div>
  );
}
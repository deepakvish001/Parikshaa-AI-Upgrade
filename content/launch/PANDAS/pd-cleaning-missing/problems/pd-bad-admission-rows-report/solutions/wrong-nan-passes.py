import sys
import pandas as pd


def bad_rows(df, wards):
    age = pd.to_numeric(df["age"].where(df["age"].str.fullmatch(r"[0-9]+")), errors="coerce")
    ok_age = ~((age < 0) | (age > 120))
    ok_ward = df["ward"].isin(wards)
    ok_fee = df["fee"].str.fullmatch(r"[0-9]+")
    report = []
    for row, (a, w, f) in enumerate(zip(ok_age, ok_ward, ok_fee), start=1):
        broken = [name for name, ok in (("age", a), ("ward", w), ("fee", f)) if not ok]
        if broken:
            report.append(f"{row}:" + "+".join(broken))
    return report


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        wards = [next(data) for _ in range(int(next(data)))]
        n = int(next(data))
        cells = [next(data) for _ in range(3 * n)]
        df = pd.DataFrame({"age": cells[0::3], "ward": cells[1::3], "fee": cells[2::3]})
        report = bad_rows(df, wards)
        print(" ".join(report) if report else "OK")


main()

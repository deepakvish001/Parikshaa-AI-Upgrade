import sys
import pandas as pd


def bad_rows(df, wards):
    # one string for every wrong row
    return []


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

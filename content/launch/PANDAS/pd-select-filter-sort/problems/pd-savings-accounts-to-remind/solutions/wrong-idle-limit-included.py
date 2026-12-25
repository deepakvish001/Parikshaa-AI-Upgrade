import sys
import pandas as pd


def accounts_to_remind(accounts, closed_scheme, min_balance, idle_limit):
    return accounts.query(
        "scheme != @closed_scheme and "
        "((balance < @min_balance and `days idle` >= @idle_limit) or balance == 0)"
    )


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, closed, low, limit = int(data[pos]), data[pos + 1], int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        block = data[pos:pos + 4 * n]
        pos += 4 * n
        accounts = pd.DataFrame({
            "acc": [int(x) for x in block[0::4]],
            "scheme": block[1::4],
            "balance": [int(x) for x in block[2::4]],
            "days idle": [int(x) for x in block[3::4]],
        })
        found = accounts_to_remind(accounts, closed, low, limit)
        print(" ".join(map(str, found["acc"].tolist())) or "NONE")


main()

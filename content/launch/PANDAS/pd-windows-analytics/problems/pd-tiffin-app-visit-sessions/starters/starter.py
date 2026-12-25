import sys
import pandas as pd


def visit_summary(df, gap):
    # TODO: return a DataFrame with columns user, visits, paid and longest
    return pd.DataFrame({"user": df["user"], "visits": 1, "paid": 0, "longest": 0})


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, gap = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({"user": part[0::3], "minute": [int(x) for x in part[1::3]], "action": part[2::3]})
        res = visit_summary(df, gap)
        for u, a, b, c in zip(res["user"].tolist(), res["visits"].tolist(), res["paid"].tolist(), res["longest"].tolist()):
            print(u, int(a), int(b), int(c))


main()

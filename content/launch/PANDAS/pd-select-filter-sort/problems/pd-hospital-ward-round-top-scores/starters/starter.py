import sys

import pandas as pd


def round_list(checks, k):
    # TODO: return the rows to visit, in order
    return checks.iloc[0:0]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        block = data[pos:pos + 3 * n]
        pos += 3 * n
        checks = pd.DataFrame({"name": block[0::3], "status": block[1::3], "score": [int(x) for x in block[2::3]]})
        out = round_list(checks, k)
        print(" ".join(f"{a}:{b}" for a, b in zip(out["name"].tolist(), out["score"].tolist())) or "none")


main()

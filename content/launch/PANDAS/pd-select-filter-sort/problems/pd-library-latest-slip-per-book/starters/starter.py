import sys

import pandas as pd


def latest_slips(slips):
    # TODO: return the newest slip of every member and book
    return slips.iloc[0:0]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        block = data[pos:pos + 3 * n]
        pos += 3 * n
        slips = pd.DataFrame({"slip": range(1, n + 1), "member": block[0::3], "book": block[1::3],
                              "fine": [int(x) for x in block[2::3]]})
        out = latest_slips(slips)
        print(len(out), *[f"{s}:{f}" for s, f in zip(out["slip"].tolist(), out["fine"].tolist())])


main()

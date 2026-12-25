import sys

import pandas as pd


def certificate_numbers(readers):
    pages = readers["pages"]
    return pd.DataFrame({
        "place": pages.rank(method="min", ascending=False),
        "shelf": pages.rank(method="dense", ascending=False),
        "share": pages.rank(method="average", ascending=False),
        "token": pages.rank(method="first", ascending=False),
    })


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    for _ in range(data[0]):
        n = data[pos]
        readers = pd.DataFrame({"pages": data[pos + 1:pos + 1 + n]})
        pos += 1 + n
        out = certificate_numbers(readers)
        rows = zip(out["place"].tolist(), out["shelf"].tolist(), out["share"].tolist(), out["token"].tolist())
        print(*[f"{int(p)},{int(s)},{h:.1f},{int(k)}" for p, s, h, k in rows])


main()

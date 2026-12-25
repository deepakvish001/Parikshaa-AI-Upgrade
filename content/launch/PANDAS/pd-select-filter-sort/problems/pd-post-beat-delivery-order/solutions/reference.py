import sys
import pandas as pd


def loading_order(parcels):
    return parcels.sort_values(["beat", "grams"], ascending=[True, False])


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        block = data[pos:pos + 3 * n]
        pos += 3 * n
        parcels = pd.DataFrame({
            "pid": [int(x) for x in block[0::3]],
            "beat": [int(x) for x in block[1::3]],
            "grams": [int(x) for x in block[2::3]],
        })
        print(" ".join(map(str, loading_order(parcels)["pid"].tolist())))


main()

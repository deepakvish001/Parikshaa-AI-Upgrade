import sys
import pandas as pd


def call_list(df, asked):
    picked = df.set_index("bus").loc[asked]
    return picked.reset_index(drop=True)


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        df = pd.DataFrame({
            "bus": [int(x) for x in data[pos:pos + 3 * n:3]],
            "route": data[pos + 1:pos + 3 * n:3],
            "seats": [int(x) for x in data[pos + 2:pos + 3 * n:3]],
        })
        pos += 3 * n
        asked = [int(x) for x in data[pos:pos + k]]
        pos += k
        out = call_list(df, asked)
        print(*out.columns)
        for label, row in zip(out.index, out.itertuples(index=False, name=None)):
            print(label, *row)


main()

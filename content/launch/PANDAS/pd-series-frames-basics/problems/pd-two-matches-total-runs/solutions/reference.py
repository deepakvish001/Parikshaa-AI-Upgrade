import sys
import pandas as pd


def totals(names1, runs1, names2, runs2, asked):
    first = pd.Series(runs1, index=names1)
    second = pd.Series(runs2, index=names2)
    both = first.add(second, fill_value=0)
    return both.reindex(asked, fill_value=-1).astype("int64").tolist()


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        names1 = data[pos:pos + 2 * a:2]
        runs1 = [int(x) for x in data[pos + 1:pos + 2 * a:2]]
        pos += 2 * a
        names2 = data[pos:pos + 2 * b:2]
        runs2 = [int(x) for x in data[pos + 1:pos + 2 * b:2]]
        pos += 2 * b
        asked = data[pos:pos + k]
        pos += k
        print(*totals(names1, runs1, names2, runs2, asked))


main()

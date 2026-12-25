import sys


def shelf(ops):
    # ops are pairs (t, v). Return the codes found by the picks.
    row = []
    places = {}
    out = []
    for t, v in ops:
        if t == 1:
            mine = places.setdefault(v, [])
            row.append((v, len(mine)))
            mine.append(len(row) - 1)  # viz: add
        elif t == 2:
            for p in range(len(row) - 1, -1, -1):
                if row[p][0] == v:
                    del row[p]
                    break
        else:
            out.append(row[v][0])  # viz: pick
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("\n".join(map(str, shelf(list(zip(data[1::2], data[2::2]))))))


main()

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
            if places.get(v):
                hole = places[v].pop(0)
                row[:] = [(c, s - 1) if c == v else (c, s) for c, s in row]
                code, slot = row.pop()
                if hole < len(row):
                    row[hole] = (code, slot)
                    places[code][slot] = hole
        else:
            out.append(row[v][0])  # viz: pick
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("\n".join(map(str, shelf(list(zip(data[1::2], data[2::2]))))))


main()

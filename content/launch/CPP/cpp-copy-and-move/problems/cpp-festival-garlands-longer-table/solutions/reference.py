import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    q = next(it)
    row = []
    out = []
    for _ in range(q):
        kind = next(it)
        if kind == 1:
            n, c = next(it), next(it)
            row.append((n, c, {}))
            out.append("0 1")
        elif kind == 2:
            n, c, ch = row[next(it)]
            row.append((n, c, dict(ch)))
            out.append("1 0")
        elif kind == 3:
            out.append(f"0 {len(row)}")
        elif kind == 4:
            i = next(it)
            row.pop(i)
            out.append(f"0 {len(row) - i}")
        elif kind == 5:
            i, p, v = next(it), next(it), next(it)
            if p < row[i][0]:
                row[i][2][p] = v
        else:
            n, c, ch = row[next(it)]
            out.append(f"{n} {ch.get(0, c)} {ch.get(n - 1, c)}")
    total = sum(ch.get(0, c) for n, c, ch in row)
    out.append(f"{len(row)} {total} 0")
    print("\n".join(out))


main()

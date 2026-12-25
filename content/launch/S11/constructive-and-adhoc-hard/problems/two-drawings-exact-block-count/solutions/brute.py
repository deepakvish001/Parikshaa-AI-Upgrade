import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    out = []
    for _ in range(data[0]):
        n, m, V = data[at:at + 3]
        r = data[at + 3:at + 3 + n]
        c = data[at + 3 + n:at + 3 + n + m]
        at += 3 + n + m
        states = {((0,) * m, 0): []}
        for i in range(n):
            rows = [()]
            for j in range(m):
                rows = [row + (v,) for row in rows for v in range(min(r[i], c[j]) + 1)]
            rows = [row for row in rows if max(row) == r[i]]
            after = {}
            for (tops, total), grid in states.items():
                for row in rows:
                    key = (tuple(map(max, tops, row)), total + sum(row))
                    if key[1] <= V and key not in after:
                        after[key] = grid + [row]
            states = after
        grid = states.get((tuple(c), V))
        if grid is None:
            out.append("-1")
        else:
            out.extend(" ".join(map(str, row)) for row in grid)
    print("\n".join(out))


main()

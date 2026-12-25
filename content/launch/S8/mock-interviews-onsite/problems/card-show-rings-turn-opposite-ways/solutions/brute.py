import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    g = [data[3 + r * m:3 + (r + 1) * m] for r in range(n)]
    for d in range(min(n, m) // 2):
        cells = [(d, c) for c in range(d, m - d)]
        cells += [(r, m - 1 - d) for r in range(d + 1, n - d)]
        cells += [(n - 1 - d, c) for c in range(m - 2 - d, d - 1, -1)]
        cells += [(r, d) for r in range(n - 2 - d, d, -1)]
        vals = [g[r][c] for r, c in cells]
        for _ in range(k % len(vals)):
            if d % 2 == 0:
                vals.insert(0, vals.pop())
            else:
                vals.append(vals.pop(0))
        for (r, c), v in zip(cells, vals):
            g[r][c] = v
    for row in g:
        print(*row)


main()

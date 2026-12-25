import sys


def best_seats(g):
    c = len(g[0])
    masks = [m for m in range(1 << c) if not m & (m >> 1) & (m >> 2)]
    fits = [[k for k, p in enumerate(masks) if not p & (m << 1) and not p & (m >> 1)] for m in masks]
    best = [0 if m == 0 else -1 for m in masks]
    for row in g:
        broken = sum(1 << j for j in range(c) if row[j] < 0)
        cur = [-1] * len(masks)
        for t, m in enumerate(masks):
            if not m & broken:
                value = sum(row[j] for j in range(c) if m >> j & 1)
                top = max(best[k] for k in fits[t])
                cur[t] = top + value  # viz: row
        best = cur
    return max(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    print(best_seats([data[2 + i * c:2 + (i + 1) * c] for i in range(r)]))


main()

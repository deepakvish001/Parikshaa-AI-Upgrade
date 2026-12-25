import sys
import random


def upside_square(page):
    mod = (1 << 61) - 1
    across = random.randrange(500, mod - 500)
    down = random.randrange(500, mod - 500)
    r, c = len(page), len(page[0])
    side = min(r, c)
    pa, pd = [1], [1]
    for _ in range(side):
        pa.append(pa[-1] * across % mod)
        pd.append(pd[-1] * down % mod)

    def table(grid):
        t = [[0] * (c + 1)]
        for row in grid:
            cur = [0]
            run = 0
            for j in range(c):
                run = (run * across + ord(row[j])) % mod
                cur.append((t[-1][j + 1] * down + run) % mod)
            t.append(cur)
        return t

    here = table(page)
    turned = table([row[::-1] for row in reversed(page)])

    def blocks(t, i, k):
        x, y = pa[k], pd[k]
        both = x * y % mod
        top, bottom = t[i], t[i + k]
        return [(bottom[j + k] - bottom[j] * x - top[j + k] * y + top[j] * both) % mod for j in range(c - k + 1)]

    def first(k):
        seen = set()
        for i in range(r - k + 1):
            seen.update(blocks(turned, i, k))
        for i in range(r - k + 1):
            for j, h in enumerate(blocks(here, i, k)):
                if h in seen:
                    return i + 1, j + 1
        return None

    lo, hi = 1, side
    best = first(1)  # viz: start
    while lo < hi:
        mid = (lo + hi + 1) // 2
        spot = first(mid)  # viz: try
        if spot:
            lo, best = mid, best  # viz: keep
        else:
            hi = mid - 1  # viz: drop
    return lo, best[0], best[1]


def main():
    data = sys.stdin.read().split()
    print(*upside_square(data[2:]))


main()

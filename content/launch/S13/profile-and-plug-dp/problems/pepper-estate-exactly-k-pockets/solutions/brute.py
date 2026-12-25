import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    profit = data[3:]
    n = r * c
    sides, all_eight, edge = [], [], 0
    for i in range(r):
        for j in range(c):
            near = around = 0
            for x in range(max(0, i - 1), min(r, i + 2)):
                for y in range(max(0, j - 1), min(c, j + 2)):
                    if (x, y) != (i, j):
                        around |= 1 << (x * c + y)
                        if x == i or y == j:
                            near |= 1 << (x * c + y)
            sides.append(near)
            all_eight.append(around)
            if i in (0, r - 1) or j in (0, c - 1):
                edge |= 1 << (i * c + j)

    def group(plots, start, touch):
        seen = todo = start
        while todo:
            low = todo & -todo
            todo ^= low
            new = touch[low.bit_length() - 1] & plots & ~seen
            seen |= new
            todo |= new
        return seen

    best = None

    def choose(t, bought, total):
        # plots 0..t-1 are decided
        nonlocal best
        if t < n:
            choose(t + 1, bought, total)
            choose(t + 1, bought | 1 << t, total + profit[t])
            return
        if bought == 0 or best is not None and total <= best:
            return
        if group(bought, bought & -bought, sides) != bought:
            return
        left, pockets = ((1 << n) - 1) ^ bought, 0
        while left:
            part = group(left, left & -left, all_eight)
            left ^= part
            pockets += part & edge == 0
        if pockets == k:
            best = total

    choose(0, 0, 0)
    print("IMPOSSIBLE" if best is None else best)


main()

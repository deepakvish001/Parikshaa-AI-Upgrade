import sys


def fewest_shifts(hours, limit, clashes):
    # clashes: list of (x, y) with job numbers from 1. Return the fewest shifts.
    n = len(hours)
    bad = [0] * n
    for x, y in clashes:
        bad[x - 1] |= 1 << (y - 1)
        bad[y - 1] |= 1 << (x - 1)
    size = 1 << n
    total = [0] * size
    ok = [True] * size
    for mask in range(1, size):
        low = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        total[mask] = total[rest] + hours[low]
        ok[mask] = ok[rest] and total[mask] <= limit and not bad[low] & rest
    best = [0] * size
    for mask in range(1, size):
        low = mask & -mask
        others = mask ^ low
        sub, least = others, n
        while True:
            if ok[sub | low] and best[others ^ sub] < least:
                least = best[others ^ sub]
            if not sub:
                break
            sub = (sub - 1) & others
        best[mask] = least + 1  # viz: set
    return best[size - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, m = data[:3]
    clashes = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(m)]
    print(fewest_shifts(data[3:3 + n], limit, clashes))


main()

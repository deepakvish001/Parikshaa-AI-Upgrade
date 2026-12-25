import sys


def main():
    data = sys.stdin.read().split()
    days, n = int(data[0]), int(data[1])
    lo = [int(x) for x in data[2:2 + days]]
    hi = [int(x) for x in data[2 + days:2 + 2 * days]]
    rest = [int(x) for x in data[2 + 2 * days:]]
    best = None
    for mask in range(1 << n):
        load = [0] * days
        total = 0
        for j in range(n):
            if mask >> j & 1:
                l, r, v = rest[3 * j:3 * j + 3]
                total += v
                for d in range(l - 1, r):
                    load[d] += 1
        if all(a <= x <= b for a, x, b in zip(lo, load, hi)):
            if best is None or total > best:
                best = total
    print("IMPOSSIBLE" if best is None else best)


main()

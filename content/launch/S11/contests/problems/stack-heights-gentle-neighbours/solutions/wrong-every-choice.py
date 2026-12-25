import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
    at = 3 + n * k
    pairs = [data[at + 4 * j:at + 4 * j + 4] for j in range(m)]
    best = None
    for high in product(range(k), repeat=n):
        total = sum(cost[i][x] for i, x in enumerate(high))
        for a, b, w, d in pairs:
            gap = abs(high[a - 1] - high[b - 1])
            if gap > d:
                break
            total += w * gap
        else:
            if best is None or total < best:
                best = total
    print(best)


main()

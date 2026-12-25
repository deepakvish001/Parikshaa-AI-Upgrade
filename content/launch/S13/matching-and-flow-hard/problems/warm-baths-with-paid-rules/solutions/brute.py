import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    baths = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    rest = data[2 + 3 * n:]
    rules = [rest[4 * r:4 * r + 4] for r in range(m)]
    # an optimal bath is linked to an old temperature by at most n - 1 exact rules
    reach = (n - 1) * max([abs(r[2]) for r in rules] + [0])
    low = min(b[0] for b in baths) - reach
    high = max(b[0] for b in baths) + reach
    best = None
    for x in product(range(low, high + 1), repeat=n):
        cost = 0
        for y, (a, u, d) in zip(x, baths):
            cost += u * (y - a) if y > a else d * (a - y)
        for i, j, c, p in rules:
            over = x[i - 1] - x[j - 1] - c
            if over > 0:
                cost += p * over
        if best is None or cost < best:
            best = cost
    print(best)


main()

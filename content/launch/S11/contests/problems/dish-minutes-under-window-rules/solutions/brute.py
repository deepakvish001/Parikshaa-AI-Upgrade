import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    u = data[2:2 + n]
    g = data[2 + n:2 + 2 * n]
    rules = [data[2 + 2 * n + 4 * j: 6 + 2 * n + 4 * j] for j in range(m)]
    best = None
    for plan in itertools.product(*[range(x + 1) for x in u]):
        if all(lo <= sum(plan[l - 1:r]) <= hi for l, r, lo, hi in rules):
            worth = sum(a * b for a, b in zip(plan, g))
            if best is None or worth > best:
                best = worth
    print("NO" if best is None else best)


main()

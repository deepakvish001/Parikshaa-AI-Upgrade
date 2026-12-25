import sys


def main():
    n, lo, hi, up, down, *a = map(int, sys.stdin.read().split())
    reach = n * max(abs(lo), abs(hi), 1)
    heights = range(min(a) - reach, max(a) + reach + 1)

    def price(x, target):
        return up * (x - target) if x > target else down * (target - x)

    best = {x: price(x, a[0]) for x in heights}
    for target in a[1:]:
        best = {x: price(x, target) + min((best[x - d] for d in range(lo, hi + 1) if x - d in best), default=10**18) for x in heights}
    print(min(best.values()))


main()

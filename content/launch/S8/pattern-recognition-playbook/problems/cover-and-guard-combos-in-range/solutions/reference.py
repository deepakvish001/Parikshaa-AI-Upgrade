import sys


def count_combos(lo, hi, cover_model, cover_price, guard_model, guard_price):
    guards = {}
    for model, price in zip(guard_model, guard_price):
        guards.setdefault(model, []).append(price)
    for prices in guards.values():
        prices.sort()
    total = 0
    upper, lower, last = 0, 0, None
    for model, x in sorted(zip(cover_model, cover_price)):
        prices = guards.get(model, [])
        if model != last:
            upper = lower = len(prices)
            last = model
        while upper > 0 and x + prices[upper - 1] > hi:
            upper -= 1
        while lower > 0 and x + prices[lower - 1] >= lo:
            lower -= 1
        total += upper - lower  # viz: count
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, lo, hi = d[:4]
    cm, cp = d[4:4 + n], d[4 + n:4 + 2 * n]
    gm, gp = d[4 + 2 * n:4 + 2 * n + m], d[4 + 2 * n + m:]
    print(count_combos(lo, hi, cm, cp, gm, gp))


main()

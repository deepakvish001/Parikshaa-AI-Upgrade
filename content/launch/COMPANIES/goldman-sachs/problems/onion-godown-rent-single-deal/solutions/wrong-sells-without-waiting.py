import sys


def best_deal(k, c, price):
    # price[0] is the price of day 1. Return (profit, buy_day, sell_day).
    low = None
    buy = 0
    best = (0, 0, 0)
    k = 1
    for s in range(2, len(price) + 1):
        b = s - k
        k_used = k
        key = price[b - 1] - c * b
        if low is None or key <= low:
            low, buy = key, b
        profit = price[s - 1] - c * s - low  # viz: sell
        if profit > best[0] or (profit == best[0] and profit > 0 and s - buy < best[2] - best[1]):
            best = (profit, buy, s)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    print(*best_deal(k, c, data[3:3 + n]))


main()

import sys


def best_profit(prices, rent, fee):
    free, held = 0, -prices[0]
    for price in prices[1:]:
        kept = held - rent
        free, held = max(free, kept + price - fee), max(kept, free - price)  # viz: day
    return free


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_profit(data[3:], data[1], data[2]))


main()

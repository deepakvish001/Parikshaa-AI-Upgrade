import sys


def best_profit(prices, rent, fee):
    return sum(max(0, y - x - rent - fee) for x, y in zip(prices, prices[1:]))


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_profit(data[3:], data[1], data[2]))


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[0], data[1]
    at = 2
    prices = []
    for _ in range(m):
        size = data[at]
        prices += data[at + 1:at + 1 + size]
        at += 1 + size
    prices.sort()
    print(prices[k - 1])


main()

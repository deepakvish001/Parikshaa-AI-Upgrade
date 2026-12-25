import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, off = data[0], data[1]
    prices = data[2:2 + n]
    cheaper = []
    for price in prices:
        left = price - off
        cheaper.append(left if left > 1 else 1)
    print(*cheaper)
    print(*prices)


main()

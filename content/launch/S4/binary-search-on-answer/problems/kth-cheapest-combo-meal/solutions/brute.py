import sys


def main():
    # List every combo, sort the prices, and read place k. Fine for the small tests only.
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    p = [int(t) for t in data[3:3 + n]]
    d = [int(t) for t in data[3 + n:3 + n + m]]
    prices = sorted(x + y for x in p for y in d)
    v = prices[k - 1]
    print(v, prices.count(v))


main()

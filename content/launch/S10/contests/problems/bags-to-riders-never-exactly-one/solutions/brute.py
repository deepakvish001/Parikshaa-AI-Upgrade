import sys
from math import comb


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, k = data[1 + 2 * i], data[2 + 2 * i]
        ways = [1] + [0] * n
        for rider in range(k):
            ways = [sum(comb(m, got) * ways[m - got] for got in range(m + 1) if got != 1) % 1000000007 for m in range(n + 1)]
        print(ways[n])


main()

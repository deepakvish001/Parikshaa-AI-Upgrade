import sys
import math
import numpy as np


def enough_bowlers(n, bowlers, k, least):
    share = bowlers / n
    total = 0.0
    for got in range(least, k + 1):
        ways = math.comb(k, got)
        total += ways * share ** got * (1 - share) ** (k - got)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        n, bowlers, k, least = data[1 + 4 * c:5 + 4 * c]
        print("%.9f" % enough_bowlers(n, bowlers, k, least))


main()

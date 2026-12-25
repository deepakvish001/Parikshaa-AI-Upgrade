import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for t in range(data[0]):
        low, high, k = data[1 + 3 * t:4 + 3 * t]
        total = 0
        for i in range(low, high + 1):
            total += i * math.comb(i, k)
        print(total % 1000000007)


import math
main()

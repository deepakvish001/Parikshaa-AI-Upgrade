import sys
import math


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, r, b = data[1 + 3 * i:4 + 3 * i]
        value = math.comb(n, r)
        zeros = 0
        while value % b == 0:
            value //= b
            zeros += 1
        print(zeros)


main()

import sys
from math import isqrt


def need(r):
    return r * (r + 1) // 2


def rows(d):
    return (isqrt(8 * d + 1) - 1) // 2


def main():
    data = sys.stdin.read().split()
    print(need(6), rows(100), need(100000), rows(10**12))
    for i in range(int(data[0])):
        op = data[1 + 3 * i]
        v = int(data[3 + 3 * i])
        print(need(v) if op == "1" else rows(v))


main()

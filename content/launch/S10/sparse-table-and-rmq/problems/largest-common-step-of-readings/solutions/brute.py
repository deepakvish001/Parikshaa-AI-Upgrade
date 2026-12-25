import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        g = 0
        for i in range(l - 1, r):
            g = math.gcd(g, abs(a[i] - a[l - 1]))
        print(g)


import math
main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    k = 2 + n
    for _ in range(q):
        l, r = data[k], data[k + 1]
        k += 2
        g = 0
        for i in range(l, r):
            g = math.gcd(g, a[i] - a[l - 1])
        print(g)


import math

main()

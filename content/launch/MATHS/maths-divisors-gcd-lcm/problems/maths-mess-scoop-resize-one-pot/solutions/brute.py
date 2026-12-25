import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    best = None
    for i in range(len(a)):
        g = 0
        for j, x in enumerate(a):
            if j != i:
                g = math.gcd(g, x)
        sizes = [a[i] // g * g, a[i] // g * g + g]
        cost = min(abs(a[i] - y) for y in sizes if 1 <= y <= 10**9)
        if best is None or (-g, cost) < best:
            best = (-g, cost)
    print(-best[0], best[1])


import math

main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = data[1::2][:n]
    h = data[2::2][:n]
    total = 0
    for mask in range(1 << n):
        boats = [i for i in range(n) if mask >> i & 1]
        if len(boats) < 2:
            continue
        g = 0
        for i in boats:
            g = math.gcd(g, t[i])
        if g == 1:
            total += max(h[i] for i in boats) - min(h[i] for i in boats)
    print(total % 998244353)


import math

main()

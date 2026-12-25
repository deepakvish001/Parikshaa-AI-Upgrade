import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    rest = data[1 + n:]
    near = [0] * n
    for u, v in zip(rest[::2], rest[1::2]):
        near[u - 1] |= 1 << (v - 1)
        near[v - 1] |= 1 << (u - 1)
    total = 0
    for mask in range(1, 1 << n):
        seen = mask & -mask
        while True:
            grown = seen
            for i in range(n):
                if seen >> i & 1:
                    grown |= near[i] & mask
            if grown == seen:
                break
            seen = grown
        if seen != mask:
            continue
        g = 0
        for i in range(n):
            if mask >> i & 1:
                g = gcd(g, a[i])
        if g == 1:
            total += 1
    print(total % 1000000007)


main()

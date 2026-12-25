import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    vats = [0] * (n + 1)
    kind = [0] + [math.gcd(x, n) for x in range(1, n + 1)]
    for _ in range(q):
        if next(data) == 1:
            g, v = next(data), next(data)
            for x in range(1, n + 1):
                if kind[x] == g:
                    vats[x] += v
        else:
            r = next(data)
            print(sum(vats[1:r + 1]) % 1000000007)


import math

main()

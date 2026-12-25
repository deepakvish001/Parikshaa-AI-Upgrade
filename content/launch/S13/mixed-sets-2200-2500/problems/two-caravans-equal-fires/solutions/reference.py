import sys
from math import gcd


def count_camps(A, B):
    top = min(A, B)
    mu = [1] * (top + 1)
    prime = bytearray([1]) * (top + 1)
    for p in range(2, top + 1):
        if prime[p]:
            for x in range(p, top + 1, p):
                prime[x] = 0
                mu[x] = -mu[x]
            for x in range(p * p, top + 1, p * p):
                mu[x] = 0
    free = [d for d in range(1, top + 1) if mu[d]]
    total = 0
    g = 1
    while g <= top and g * g <= A + B:
        here = 0
        a, b, last = A // g, B // g, top // g
        for d in free:
            if d > last:
                break
            u, v, step = a // d, b // d, g // gcd(g, d)
            full, rest = divmod(u, step)
            also, over = divmod(v, step)
            pairs = full * v + rest * also
            if rest + over >= step:
                pairs += rest + over - step + 1
            here += pairs if mu[d] > 0 else -pairs
        total += here  # viz: size
        g += 1
    return total


def main():
    A, B = map(int, sys.stdin.read().split())
    print(count_camps(A, B))


main()

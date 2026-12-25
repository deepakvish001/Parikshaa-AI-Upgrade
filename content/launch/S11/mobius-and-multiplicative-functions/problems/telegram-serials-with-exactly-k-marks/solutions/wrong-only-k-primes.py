import sys
from math import comb, isqrt


def count_marked(n, K):
    r = isqrt(n)
    omega = [0] * (r + 1)
    free = [True] * (r + 1)
    for p in range(2, r + 1):
        if omega[p] == 0:
            omega[p::p] = [w + 1 for w in omega[p::p]]
            if p * p <= r:
                free[p * p::p * p] = [False] * (r // (p * p))
    sums = [0] * 21
    for m in range(1, r + 1):
        w = omega[m]  # viz: m
        if free[m]:
            sums[w] += n // (m * m)
    total = 0
    for w in range(K, K + 1):
        total += (-1) ** (w - K) * comb(w, K) * sums[w]
    return total


def main():
    n, K = map(int, sys.stdin.read().split())
    print(count_marked(n, K))


main()

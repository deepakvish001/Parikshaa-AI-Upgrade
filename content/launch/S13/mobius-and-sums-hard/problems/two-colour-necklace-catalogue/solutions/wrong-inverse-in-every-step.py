import sys
from itertools import accumulate
from operator import mul

MOD = 1000000007


def count_necklaces(a, b):
    # Return the number of necklaces with 1..a red and 1..b blue beads, modulo MOD.
    fact = [1] * (a + b + 1)
    for i in range(2, a + b + 1):
        fact[i] = fact[i - 1] * i % MOD
    top = max(a, b)
    under = [1] * (top + 1)  # under[i] = 1 / i!
    under[top] = pow(fact[top], MOD - 2, MOD)
    for i in range(top, 0, -1):
        under[i - 1] = under[i] * i % MOD
    inverse = [0] + [under[i] * fact[i - 1] % MOD for i in range(1, top + 1)]
    weight = [u * v % MOD for u, v in zip(under, inverse)]
    ones = list(accumulate(inverse))

    most = min(a, b)
    phi = list(range(most + 1))
    for p in range(2, most + 1):
        if phi[p] == p:
            for j in range(p, most + 1, p):
                phi[j] -= phi[j] // p

    total = 0
    for g in range(1, most + 1):
        x, y = a // g, b // g
        rows = 0
        for i in range(1, x + 1):
            rows += fact[y + i] * pow(fact[i], MOD - 2, MOD) % MOD * pow(i, MOD - 2, MOD)
        rows %= MOD
        total += phi[g] * inverse[g] % MOD * (rows * under[y] - ones[x])  # viz: add
    return total % MOD


def main():
    a, b = map(int, sys.stdin.read().split())
    print(count_necklaces(a, b))


main()

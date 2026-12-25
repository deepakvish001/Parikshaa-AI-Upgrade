import sys


MOD = 1000000007


def count_gardens(n, k):
    inverse = [1] * (k + 1)
    for i in range(2, k + 1):
        inverse[i] = MOD - (MOD // i) * inverse[MOD % i] % MOD
    sign = 1 if n % 2 == 0 else MOD - 1
    choose = 1
    total = 0
    for c in range(k + 1):
        base = (c - 1) % MOD
        high = 1
        for _ in range(n):
            high = high * base % MOD
        ways = (high + sign * base) % MOD
        term = choose * ways % MOD
        total = (total + (term if (k - c) % 2 == 0 else MOD - term)) % MOD  # viz: add
        if c < k:
            choose = choose * (k - c) % MOD * inverse[c + 1] % MOD
    return total


def main():
    n, k = map(int, sys.stdin.read().split())
    print(count_gardens(n, k))


main()

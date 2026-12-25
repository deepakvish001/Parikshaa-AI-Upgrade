import sys


def count_plans(n, k, d):
    # n songs, k groups, any d songs in a row differ. Return the number of plans modulo 1000000007.
    mod = 1000000007
    if k > n:
        return 0
    if n < d:
        return 1 if k == n else 0
    if k < d:
        return 0
    size = n - d + 1
    groups = k - d + 1
    fact = [1] * (groups + 1)
    for i in range(1, groups + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [pow(fact[groups], mod - 2, mod)] * (groups + 1)
    for i in range(groups, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    total = 0
    for i in range(groups + 1):
        term = inv[i] * inv[groups - i] % mod * pow(groups - i, size, mod) % mod
        total = (total - term if i % 2 else total + term) % mod  # viz: term
    return total


def main():
    n, k, d = map(int, sys.stdin.read().split())
    print(count_plans(n, k, d))


main()

import sys


MOD = 1000000007


def count_placements(n, m, r):
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD  # viz: fact
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD

    def choose(a, b):
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD

    old = m - r
    total = 0
    for j in range(old + 1):
        again = 1
        for i in range(2, n - r - j + 1):
            again = again * i % MOD
        ways = choose(old, j) * again % MOD
        total = (total + (ways if j % 2 == 0 else MOD - ways)) % MOD  # viz: term
    return total * choose(m, r) % MOD


def main():
    n, m, r = map(int, sys.stdin.read().split())
    print(count_placements(n, m, r))


main()

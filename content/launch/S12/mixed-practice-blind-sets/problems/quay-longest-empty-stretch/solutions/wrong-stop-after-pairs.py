import sys


def gap_total(n, k):
    # Return the sum of the largest free run over all choices, modulo 1000000007.
    mod = 1000000007
    fact = [1] * (n + 2)
    for i in range(1, n + 2):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 2)
    inv[n + 1] = pow(fact[n + 1], -1, mod)
    for i in range(n + 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    free = n - k
    every = fact[n] * inv[k] % mod * inv[free] % mod
    total = 0
    for limit in range(free):
        fit = 0
        for j in range(min(3, k + 2)):
            rest = free - j * (limit + 1)
            if rest < 0:
                break
            term = fact[k + 1] * inv[j] % mod * inv[k + 1 - j] % mod * fact[rest + k] % mod * inv[rest] % mod * inv[k] % mod
            fit = (fit - term if j & 1 else fit + term) % mod  # viz: term
        total = (total + every - fit) % mod
    return total


def main():
    print(gap_total(*map(int, sys.stdin.read().split())))


main()

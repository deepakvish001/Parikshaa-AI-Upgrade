import sys


def count_bangles(n, m, a, b):
    # Return the number of designs modulo 998244353.
    mod = 998244353
    fact = [1] * (n + 1)
    for i in range(2, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % mod

    def choose(x, y):
        return fact[x] * inverse[y] % mod * inverse[x - y] % mod

    total = 0
    width = b - a + 1
    for d in range(1, m + 1):
        if m % d or n % d:
            continue
        parts = m // d
        spare = n // d - parts - parts * a
        if spare < 0:
            continue
        phi, rest, p = d, d, 2
        while p * p <= rest:
            if rest % p == 0:
                phi -= phi // p
                while rest % p == 0:
                    rest //= p
            p += 1
        if rest > 1:
            phi -= phi // rest
        ways = 0
        for j in range(min(1, parts, spare // width) + 1):
            term = choose(parts, j) * choose(spare - j * width + parts - 1, parts - 1)  # viz: term
            ways = (ways - term if j & 1 else ways + term) % mod
        total = (total + phi * ways) % mod
    return total * pow(m, mod - 2, mod) % mod


def main():
    print(count_bangles(*map(int, sys.stdin.read().split())))


main()

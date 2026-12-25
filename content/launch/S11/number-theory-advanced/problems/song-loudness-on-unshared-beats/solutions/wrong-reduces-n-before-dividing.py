import sys


def total_loudness(n, m, k):
    # Return the sum of i**k over 1 <= i <= n with gcd(i, m) = 1, modulo 998244353.
    mod = 998244353
    top = k + 1
    value = [0] * (top + 1)
    for i in range(1, top + 1):
        value[i] = (value[i - 1] + pow(i, k, mod)) % mod
    fact = 1
    for i in range(2, top + 1):
        fact = fact * i % mod
    inverse = [pow(fact, mod - 2, mod)] * (top + 1)
    for i in range(top, 0, -1):
        inverse[i - 1] = inverse[i] * i % mod
    weight = [value[i] * inverse[i] % mod * inverse[top - i] % mod * (-1 if (top - i) % 2 else 1) for i in range(top + 1)]

    def power_sum(x):
        x %= mod
        after = [1] * (top + 2)
        for i in range(top, -1, -1):
            after[i] = after[i + 1] * (x - i) % mod
        before = 1
        result = 0
        for i in range(top + 1):
            result = (result + weight[i] * before % mod * after[i + 1]) % mod
            before = before * (x - i) % mod
        return result

    terms = [(1, 1)]
    rest = m
    p = 2
    while rest > 1:
        if p * p > rest:
            p = rest
        if rest % p == 0:
            while rest % p == 0:
                rest //= p
            terms += [(d * p, -sign) for d, sign in terms]
        p += 1
    total = 0
    for d, sign in terms:
        total = (total + sign * pow(d, k, mod) * power_sum((n % mod) // d)) % mod  # viz: term
    return total


def main():
    n, m, k = map(int, sys.stdin.read().split())
    print(total_loudness(n, m, k))


main()

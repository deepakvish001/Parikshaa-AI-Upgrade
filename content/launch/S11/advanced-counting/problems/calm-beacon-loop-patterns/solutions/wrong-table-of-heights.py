import sys


def phi(x):
    result = x
    p = 2
    while p * p <= x:
        if x % p == 0:
            while x % p == 0:
                x //= p
            result -= result // p
        p += 1
    if x > 1:
        result -= result // x
    return result


def count_patterns(n, h):
    mod = 1000000007
    if n % 2:
        return 0
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    def walks(top, length):
        if top < 0:
            return 0
        found = 0
        for start in range(top + 1):
            row = [0] * (top + 1)
            row[start] = 1
            for _ in range(length):
                row = [((row[x - 1] if x else 0) + (row[x + 1] if x < top else 0)) % mod for x in range(top + 1)]
            found += row[start]
        return found

    total = 0
    for size in range(2, n + 1, 2):
        if n % size == 0:
            top = min(h, size)
            total += phi(n // size) * (walks(top, size) - walks(top - 1, size))
    return total % mod * pow(n, mod - 2, mod) % mod
    for size in range(2, n + 1, 2):
        if n % size:
            continue
        inside = 0
        for period, sign in ((h + 2, 1), (h + 1, -1)):
            part = 0
            for j in range((size // 2) % period, size + 1, period):
                part += inv[j] * inv[size - j] % mod  # viz: pick
            inside += sign * period * part
        total = (total + phi(n // size) * fact[size] % mod * inside) % mod  # viz: size
    return total * pow(n, mod - 2, mod) % mod


def main():
    n, h = map(int, sys.stdin.read().split())
    print(count_patterns(n, h))


main()

import sys


MOD = 998244353


def power_terms(kinds, e, top, inv):
    # The coefficients 0..top of (c_0 + c_1 y + ... + c_m y^m)^e.
    m = len(kinds) - 1
    under = pow(kinds[0], MOD - 2, MOD)
    f = [pow(kinds[0], e, MOD)]
    for g in range(1, top + 1):
        total = 0
        for i in range(1, min(g, m) + 1):
            total += (i * (e + 1) - g) * kinds[i] * f[g - i]
        f.append(total % MOD * inv[g] % MOD * under % MOD)  # viz: term
    return f


def divisors(n):
    small = [d for d in range(1, int(n**0.5) + 2) if d * d <= n and n % d == 0]
    return small + [n // d for d in small if d * d != n]


def phi(d):
    out, p = d, 2
    while p * p <= d:
        if d % p == 0:
            out -= out // p
            while d % p == 0:
                d //= p
        p += 1
    return out - out // d if d > 1 else out


def count_bracelets(n, w, kinds):
    # kinds[i] is the number of kinds of beads with i grams. Return the number of bracelets.
    inv = [0, 1]
    for i in range(2, w + 1):
        inv.append((MOD - MOD // i) * inv[MOD % i] % MOD)
    fixed = 0
    for d in divisors(n):
        if w % d == 0:
            fixed += phi(d) * power_terms(kinds, n // d, w // d, inv)[-1]
    size = len(kinds)
    if n % 2 == 1:
        pairs = power_terms(kinds, n // 2, w // 2, inv)
        for i in range(size):
            if i <= w and (w - i) % 2 == 0:
                fixed += n * kinds[i] * pairs[(w - i) // 2]
    else:
        if w % 2 == 0:
            fixed += n // 2 * power_terms(kinds, n // 2, w // 2, inv)[-1]
        pairs = power_terms(kinds, n // 2 - 1, w // 2, inv)
        for i in range(size):
            for j in range(size):
                if i + j <= w and (w - i - j) % 2 == 0:
                    fixed += n // 2 * kinds[i] * kinds[j] * pairs[(w - i - j) // 2]
    return fixed * pow(2 * n, MOD - 2, MOD) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    print(count_bracelets(n, w, data[3 : 4 + m]))


main()

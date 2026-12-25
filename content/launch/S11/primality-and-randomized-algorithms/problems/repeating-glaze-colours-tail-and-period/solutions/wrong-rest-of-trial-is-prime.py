import sys


def is_prime(n):
    bases = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    if n < 2:
        return False
    for p in bases:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in bases:
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def common(a, b):
    while b:
        a, b = b, a % b
    return a


def rho(n):
    # one proper divisor of a composite n
    if n % 2 == 0:
        return 2
    c = 0
    while True:
        c += 1
        x = y = ys = 2
        q = g = 1
        r = 1
        while g == 1:
            x = y
            for _ in range(r):
                y = (y * y + c) % n
            k = 0
            while k < r and g == 1:
                ys = y
                for _ in range(min(128, r - k)):
                    y = (y * y + c) % n
                    q = q * abs(x - y) % n
                g = common(q, n)
                k += 128
            r *= 2
        if g == n:
            g = 1
            while g == 1:
                ys = (ys * ys + c) % n
                g = common(abs(x - ys), n)
        if g != n:
            return g


def factor_into(n, out):
    # adds the prime factors of n, with repeats, to out
    if n == 1:
        return
    if is_prime(n):
        out.append(n)
        return
    d = rho(n)
    factor_into(d, out)
    factor_into(n // d, out)


def colour_loop(a, n):
    # Return (mu, lam) for the pots a^i mod n.
    found, left, d = [], n, 2
    while d <= 10 ** 5 and d * d <= left:
        while left % d == 0:
            found.append(d)
            left //= d
        d += 1
    if left > 1:
        found.append(left)
    mu, rest, phi = 0, n, 1
    for p in sorted(set(found)):
        e = found.count(p)
        if a % p == 0:
            v, x = 0, a
            while v < e and x % p == 0:
                v += 1
                x //= p
            mu = max(mu, (e + v - 1) // v)
            rest //= p ** e
        else:
            phi *= p ** (e - 1) * (p - 1)
    primes = []
    factor_into(phi, primes)
    lam = phi
    for q in primes:
        if pow(a, lam // q, rest) == 1 % rest:  # viz: shrink
            lam //= q
    return mu, lam


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(*colour_loop(data[2 * k + 1], data[2 * k + 2]))


main()

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
def root(p):
    n = p - 1
    fs = [q for q in range(2, n + 1) if n % q == 0 and is_prime(q)] if n < 1000 else []
    if not fs:
        x, f = n, 2
        while f * f <= x:
            if x % f == 0:
                fs.append(f)
                while x % f == 0:
                    x //= f
            f += 1
        if x > 1:
            fs.append(x)
    g = 1
    while any(pow(g, n // q, p) == 1 for q in fs):
        g += 1
    return g
def divisors(n):
    out = []
    for d in range(1, int(n ** 0.5) + 1):
        if n % d == 0:
            out.append(d)
            if d * d != n:
                out.append(n // d)
    return sorted(out)
m = A[2]
if kind in ('small', 'overlap', 'same'):
    p = rng.choice([2, 3, 5, 7, 11, 13, 31, 37, 61, 73, 97, 181, 211, 241, 331, 421])
    g = root(p)
    n = p - 1
    ds = divisors(n)
    rows = []
    for _ in range(m):
        if kind == 'small':
            a, b = rng.randint(1, p - 1), rng.randint(1, p - 1)
        elif kind == 'overlap':
            d = rng.choice(ds[: max(1, len(ds) // 2 + 1)])
            a, b = pow(g, d, p), rng.randint(1, p - 1)
        else:
            a = pow(g, rng.choice(ds[1:4] or ds), p)
            b = pow(g, rng.randint(0, 3), p)
        rows.append((a, b))
else:
    p = rng.choice([999999001, 998244353, 754974721, 892371481, 1000000000 - 63])
    while not is_prime(p):
        p -= 1
    g = root(p)
    n = p - 1
    ds = divisors(n)
    rows = []
    for _ in range(m):
        if kind == 'any':
            a, b = rng.randint(1, p - 1), rng.randint(1, p - 1)
        elif kind == 'full':
            a, b = g, rng.randint(1, p - 1)
        elif kind == 'small_classes':
            d = rng.choice([x for x in ds if 2 <= x <= 60])
            a, b = pow(g, d, p), rng.randint(1, p - 1)
        elif kind == 'nested':
            d = rng.choice([x for x in ds if x <= 20])
            a, b = pow(g, d, p), pow(g, rng.choice([0, 0, 1, 2]), p)
        elif kind == 'bigindex':
            d = rng.choice(ds[-30:])
            a, b = pow(g, d, p), rng.randint(1, p - 1)
        else:
            a, b = pow(g, rng.choice([2, 4, 8, 6, 14, 12]) if n % 8 == 0 else 2, p), rng.randint(1, p - 1)
    
        rows.append((a, b))
print(p, m)
for a, b in rows:
    print(a, b)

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
from math import gcd
def lift(v, n):
    return v % n + n * rng.randint(0, (10**18 - n) // n) if v % n else n * rng.randint(1, 10**18 // n)
if kind in ('small', 'many', 'zero', 'none'):
    p = rng.choice([2, 3, 5, 7, 11, 13, 17, 19, 31, 37, 41, 61, 73, 97, 101, 181, 241])
    n = p - 1
    k = rng.randint(1, 40)
    m = rng.randint(1, 40)
    if kind == 'many':
        d = rng.choice([x for x in range(1, n + 1) if n % x == 0])
        k = d * rng.randint(1, 5)
        m = d * rng.randint(1, 5)
    if rng.random() < 0.3:
        k = lift(k, n)
        m = lift(m, n)
    x = rng.randint(0, p - 1)
    a, b = pow(x, k, p), pow(x, m, p)
    if kind == 'zero':
        a, b = rng.choice([(0, 0), (0, 1 % p), (1 % p, 0), (0, b)])
    if kind == 'none':
        a, b = rng.randint(0, p - 1), rng.randint(0, p - 1)
else:
    if kind == 'fifty':
        j = 20000 - rng.randint(0, 3000)
        while not is_prime(50000 * j + 1):
            j -= 1
        p = 50000 * j + 1
        d = 50000
        n = p - 1
        k = lift(d * rng.choice([1, 3]), n)
        m = lift(d * rng.choice([1, 7]), n)
        x = rng.randint(1, n)
        a, b = pow(x, k, p), pow(x, m, p)
    elif kind in ('full', 'split'):
        p = rng.choice([999999937, 998244353, 1000000000 - 63, 754974721])
        while not is_prime(p):
            p -= 1
        n = p - 1
        small = [d for d in range(1, 50001) if n % d == 0]
        d = rng.choice(small[-6:])
        x = rng.randint(1, n)
        if kind == 'full':
            k, m = n * rng.randint(1, 1000), lift(d, n)
        else:
            k, m = lift(n // d, n), lift(d, n)
        a, b = pow(x, k, p), pow(x, m, p)
    else:
        p = rng.randint(10**8, 10**9)
        while not is_prime(p):
            p -= 1
        n = p - 1
        while True:
            k, m = rng.randint(1, 10**18), rng.randint(1, 10**18)
            if gcd(gcd(k, m), n) <= 50000:
                break
        x = rng.randint(1, n)
        a, b = pow(x, k, p), pow(x, m, p)
        if rng.random() < 0.4:
            b = rng.randint(1, n)
print(p, k, m, a, b)

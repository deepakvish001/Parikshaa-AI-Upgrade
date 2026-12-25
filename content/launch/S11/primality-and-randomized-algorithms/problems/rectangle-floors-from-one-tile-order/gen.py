import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def is_p(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def prime(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if is_p(x):
            return x


def many(limit):
    v = 1
    small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
    while True:
        p = rng.choice(small[:rng.choice([2, 4, 15])])
        if v * p > limit:
            return v
        v *= p


t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        v = rng.randint(1, rng.choice([50, 1000, 10**6]))
    elif kind == "shaped":
        v = rng.choice([many(10**6), prime(2, 1000) ** 2, prime(2, 1000) * prime(2, 1000), prime(2, 100) ** 3, prime(2, 10**6)])
    elif kind == "many":
        v = many(10**18)
    elif kind == "random":
        v = rng.randint(1, 10**18)
    elif kind == "prime":
        v = prime(10**18 - 10**9, 10**18)
    elif kind == "square":
        v = prime(999000000, 10**9 - 1) ** 2
    elif kind == "semi":
        v = prime(999000000, 10**9 - 1) * prime(999000000, 10**9 - 1)
    elif kind == "edgecube":
        p, q = prime(999000, 10**6), prime(999000, 10**6)
        v = rng.choice([p**3, p * p * q, p * q * prime(999000, 10**6)])
    elif kind == "medium":
        v = prime(20000, 900000) * prime(20000, 900000) * prime(2, 100)
    else:
        p = prime(1000003, 1500000)
        v = rng.choice([p * p * rng.choice([1, 2, 12, 720]), p * prime(10**11, 6 * 10**11), 2 * 3 * prime(10**16, 10**17)])
    print(v)

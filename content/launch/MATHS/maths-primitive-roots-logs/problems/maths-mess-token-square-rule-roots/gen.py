import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


small = [v for v in range(2, 200) if prime(v)]
two_power = [998244353, 754974721, 469762049, 167772161]
big = [999999937, 999999929, 999999893, 999999883, 1000000000 - 63]
big = [v for v in big if prime(v)]


def a_prime(lo, hi):
    while True:
        v = rng.randint(lo, hi)
        if prime(v):
            return v


pool = [a_prime(5 * 10**8, 10**9) for _ in range(8)]
print(t)
for i in range(t):
    if kind in ("tiny", "zeros"):
        p = rng.choice(small[:8])
    elif kind == "two":
        p = rng.choice([2, 3, 5])
    elif kind == "small":
        p = rng.choice(small)
    elif kind == "onemod4":
        p = rng.choice([13, 17, 29, 41, 73, 97, 113, 193])
    elif kind == "large":
        p = rng.choice(pool)
    elif kind == "power":
        p = rng.choice(two_power)
    else:
        p = rng.choice(two_power + big + pool[:2])
    a, b, c = rng.randint(0, p - 1), rng.randint(0, p - 1), rng.randint(0, p - 1)
    if kind == "zeros":
        a, b, c = [rng.choice([0, 0, v]) for v in (a, b, c)]
    elif rng.random() < 0.6 and p > 2:
        a = rng.randint(1, p - 1)
        x = rng.randint(0, p - 1)
        y = x if rng.random() < 0.2 else rng.randint(0, p - 1)
        b = (-a * (x + y)) % p
        c = a * x * y % p
    print(a, b, c, p)

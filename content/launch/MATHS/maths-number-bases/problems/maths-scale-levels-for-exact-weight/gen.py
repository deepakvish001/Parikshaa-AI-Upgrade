import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = A[2]
print(t)
LIMIT = 10**15


def smooth(b):
    q = 1
    primes = []
    m, d = b, 2
    while d * d <= m:
        if m % d == 0:
            primes.append(d)
            while m % d == 0:
                m //= d
        d += 1
    if m > 1:
        primes.append(m)
    stop = rng.randint(1, LIMIT)
    while True:
        x = rng.choice(primes)
        if q * x > stop:
            return q, primes
        q *= x


for _ in range(t):
    b = rng.randint(2, 40)
    q = rng.randint(1, 200)
    p = rng.randint(0, 200)
    if kind == "two":
        b = rng.choice([2, 4, 8])
        q = 2 ** rng.randint(0, 10)
    elif kind == "ten":
        b = 10
        q = 2 ** rng.randint(0, 6) * 5 ** rng.randint(0, 6) * rng.choice([1, 1, 3])
    elif kind == "common":
        g = rng.randint(2, 30)
        p, q = g * rng.randint(0, 20), g * rng.choice([1, 2, 4, 5, 8])
    elif kind == "whole":
        q = rng.randint(1, 50)
        p = q * rng.randint(0, 20) + rng.choice([0, 0, 1])
    elif kind == "smooth":
        b = rng.choice([2, 6, 10, 12, 30, 360, 999983, 10**6])
        q, _ = smooth(b)
        p = rng.randint(1, LIMIT)
    elif kind == "deep":
        b = rng.choice([2, 2, 6, 10])
        e = rng.randint(19, 49)
        q = 2**e
        p = 2 * rng.randint(0, 10**6) + 1
    elif kind == "almost":
        b = rng.choice([2, 10, 6])
        x = rng.choice([3, 7, 11, 13, 10**9 + 7]) if b != 6 else rng.choice([5, 7, 11])
        q = x * 2 ** rng.randint(0, 19)
        p = rng.randint(1, 10**5) * x + 1
    elif kind == "bigcancel":
        b = rng.choice([10, 2, 210])
        g = rng.randint(10**8, 10**12)
        k = rng.choice([1, 2, 4, 5, 10, 8])
        p, q = g * rng.randint(1, 1000 // 1), g * k
    print(p, q, b)

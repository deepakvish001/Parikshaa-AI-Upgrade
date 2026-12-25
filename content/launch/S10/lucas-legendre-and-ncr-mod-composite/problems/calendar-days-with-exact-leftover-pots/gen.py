import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, limit, pmax, kind = A[1], A[2], A[3], A[4]
primes = [v for v in range(2, pmax + 1) if all(v % d for d in range(2, int(v ** 0.5) + 1))]


def pots(n, p):
    out = 1
    while n:
        out *= n % p + 1
        n //= p
    return out


print(t)
for _ in range(t):
    p = rng.choice(primes)
    if kind == "two":
        p = 2
    if kind == "big":
        p = primes[-1]
    a, b = sorted([rng.randint(0, limit), rng.randint(0, limit)])
    if kind == "whole":
        a, b = 0, limit
    if kind == "one":
        b = a
    x = pots(rng.randint(a, b), p)
    for _ in range(20):
        if x <= 10**6:
            break
        x = pots(rng.randint(0, 10**6), p)
    if x > 10**6:
        x = 1
    mode = rng.randrange(8)
    if mode == 0:
        x = rng.randint(1, 60)
    if kind == "rich":
        p = rng.choice([2, 3, 5, 7, 11, 13])
        x = {2: 524288, 3: 995328, 5: 777600, 7: 604800, 11: 665280, 13: 720720}[p]
        a, b = rng.randint(0, 100), limit - rng.randint(0, 100)
    print(a, b, p, x)

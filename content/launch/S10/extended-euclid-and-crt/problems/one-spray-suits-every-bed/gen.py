import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd

T, kind = A[1], A[2]
TOP = 10**18


def lcm(a, b):
    return a // gcd(a, b) * b


def cycles(k, pool, limit):
    out, period = [], 1
    while len(out) < k:
        m = rng.choice(pool)
        if lcm(period, m) <= limit:
            out.append(m)
            period = lcm(period, m)
    return out


def bed(m, d, good=True):
    a = d % m if good else rng.randrange(m)
    b = rng.randrange(m)
    return (m, a, b) if rng.random() < 0.5 else (m, b, a)


PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
print(T)
for _ in range(T):
    if kind == "small":
        k = rng.randint(1, 5)
        ms = cycles(k, list(range(1, rng.choice([5, 9, 14]))), 4000)
        D = rng.choice([0, rng.randint(0, 30), rng.randint(0, 5000)])
        hidden = D + rng.randint(0, 40)
        rows = [bed(m, hidden, rng.random() < 0.7) for m in ms]
    elif kind in ("primes", "primes_last"):
        k = 15 if kind == "primes_last" else 16
        ms = PRIMES[:k]
        rng.shuffle(ms)
        period = 1
        for m in ms:
            period *= m
        D = rng.randint(0, TOP)
        rows = [bed(m, rng.randrange(period)) for m in ms]
    elif kind == "huge":
        k = rng.choice([2, 3])
        a, b = rng.randint(5 * 10**8, 10**9), rng.randint(5 * 10**8, 10**9)
        ms = [a, b] if k == 2 else [a, b, rng.choice([a, b])]
        D = rng.randint(TOP // 2, TOP)
        hidden = rng.randint(1, lcm(a, b))
        rows = [bed(m, hidden) for m in ms]
    elif kind == "single":
        m = rng.randint(TOP // 2, TOP)
        D = rng.randint(TOP // 2, TOP)
        rows = [(m, rng.randrange(m), rng.randrange(m))]
    elif kind == "shared":
        k = 16
        ms = cycles(k, [2**i * 3**j for i in range(2, 30) for j in range(1, 8) if 2**i * 3**j <= 10**12], 2**34 * 3**8)
        D = rng.randint(0, TOP)
        hidden = rng.randrange(2**34 * 3**8)
        rows = [bed(m, hidden) for m in ms]
    elif kind == "clash":
        k = 16
        ms = PRIMES[:14] + [4, 4]
        D = rng.randint(0, TOP)
        rows = [bed(m, D + 5) for m in ms[:14]] + [(4, 0, 2), (4, 1, 3)]
    elif kind == "edge_out":
        D = TOP
        rows = [(TOP - 1, 0, 0)]
    elif kind == "wide":
        while True:
            a, b = rng.randint(3 * 10**7, 9 * 10**7), rng.randint(7 * 10**9, 10**10)
            if lcm(a, b) <= TOP:
                break
        hidden = rng.randrange(lcm(a, b))
        D = rng.randint(0, TOP)
        rows = [bed(a, hidden), bed(b, hidden)]
    elif kind == "late":
        ms = [1000003, 999983, 999979]
        D = TOP
        hidden = rng.randrange(10**17)
        rows = [bed(m, hidden) for m in ms]
    print(len(rows), D)
    for row in rows:
        print(*row)

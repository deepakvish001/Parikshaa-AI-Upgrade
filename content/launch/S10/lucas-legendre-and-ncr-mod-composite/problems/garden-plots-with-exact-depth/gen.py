import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, limit, pmax, kind = A[1], A[2], A[3], A[4]
primes = [v for v in range(2, min(pmax, 60) + 1) if all(v % d for d in range(2, int(v ** 0.5) + 1))]
big = [999999937, 1000003, 99991, 1000000007 - 70]


def prime():
    if kind == "two":
        return 2
    if kind == "big":
        return rng.choice([999999937, 500000003, 99999989, 1000003])
    if kind == "mid":
        return rng.choice([97, 10007, 99991, 1000003])
    return rng.choice(primes)


print(t)
for _ in range(t):
    p = prime()
    a = rng.randint(0, limit)
    b = rng.randint(0, limit)
    if kind == "full":
        p = rng.choice(primes)
        k = 1
        while p ** (k + 1) <= limit + 1:
            k += 1
        a = p ** rng.randint(1, k) - 1
        b = p ** rng.randint(1, k) - rng.randrange(2)
    if limit > 10**9 and kind not in ("full",):
        a = rng.randint(limit // 2, limit)
        b = rng.randint(limit // 2, limit) if rng.randrange(4) else rng.randint(0, 1000)
    top, digits = max(a, b), 0
    while top:
        top //= p
        digits += 1
    e = rng.randint(0, min(60, max(1, digits)))
    if rng.randrange(4) == 0:
        e = rng.randint(0, min(2, digits))
    if rng.randrange(3) == 0:
        e = digits // 2
    print(a, b, p, e)

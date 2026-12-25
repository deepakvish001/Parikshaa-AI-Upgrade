import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, pmax, nmax, kind = A[1], A[2], A[3], A[4]
primes = [v for v in range(3, pmax + 1, 2) if all(v % d for d in range(3, int(v ** 0.5) + 1, 2))]
p = primes[-1] if kind in ("top", "full") else rng.choice(primes)
print(p, t)
for _ in range(t):
    n = rng.randint(0, nmax) if nmax < 10**9 else rng.randint(nmax // 2, nmax)
    mode = rng.randrange(6)
    if kind == "full":
        n = p * rng.randint(nmax // p // 2, nmax // p - 1) + p - 1 - rng.randrange(3)
    if mode == 0:
        k = rng.choice([0, 1, n])
    elif mode == 1:
        n = min(nmax, p * rng.randint(1, max(1, nmax // p)))
        k = rng.randint(0, n)
    elif mode == 2:
        k = min(n, rng.randint(0, p))
    else:
        k = n // 2 if mode == 3 else rng.randint(0, n)
    k = min(k, n)
    print(n, k)

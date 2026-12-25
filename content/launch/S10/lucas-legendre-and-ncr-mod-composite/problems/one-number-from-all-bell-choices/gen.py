import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, nmax, qmax, kind = A[1], A[2], A[3], A[4]
primes = [v for v in range(2, qmax + 1) if all(v % d for d in range(2, int(v ** 0.5) + 1))]
print(t)
for _ in range(t):
    p = rng.choice(primes)
    if kind == "two":
        p = 2
    elif kind == "low":
        p = rng.choice([v for v in [2, 3, 5, 7] if v <= qmax])
    elif kind == "top":
        p = primes[-1]
    e = 1
    while p ** (e + 1) <= qmax:
        e += 1
    if kind in ("any", "low", "two"):
        e = rng.randint(1, e)
    n = rng.randint(0, nmax) if nmax < 10**9 else rng.randint(nmax // 2, nmax)
    mode = rng.randrange(5)
    if mode == 0 and nmax >= p:
        n = p ** rng.randint(1, max(1, len(str(nmax)) // len(str(p))))
        n = min(nmax, n - rng.randrange(2))
    print(n, p, e)

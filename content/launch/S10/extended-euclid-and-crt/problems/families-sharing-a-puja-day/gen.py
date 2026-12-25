import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
if kind in ("small", "dups", "coprime", "nested"):
    pool = {"small": list(range(1, 13)), "dups": [4, 6], "coprime": [2, 3, 5, 7, 11], "nested": [2, 4, 8, 16, 6, 12]}[kind]
    for _ in range(n):
        p = rng.choice(pool)
        print(p, rng.randrange(p))
elif kind == "same":
    p = rng.randint(1, 500)
    s = rng.randrange(p)
    for _ in range(n):
        print(p, s)
else:
    pool = list(range(1, 501))
    if kind == "high":
        pool = list(range(300, 501))
    elif kind == "smooth":
        pool = [60, 120, 180, 240, 300, 360, 420, 480]
    elif kind == "primes":
        pool = [p for p in range(2, 501) if all(p % d for d in range(2, int(p**0.5) + 1))]
    for i in range(n):
        p = pool[i % len(pool)]
        s = rng.randrange(p)
        if kind == "smooth":
            s = rng.randrange(3)
        print(p, s)

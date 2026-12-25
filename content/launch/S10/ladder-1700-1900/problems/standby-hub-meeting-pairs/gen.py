import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
print(n)
primes = [p for p in range(2, top + 1) if all(p % k for k in range(2, int(p ** 0.5) + 1))] or [1]
for i in range(n):
    a = rng.randint(1, top)
    b = None
    if kind == "rich":
        a = rng.choice([v for v in [12, 24, 36, 360, 840, 2520, 5040, 7560, 9240] if v <= top] or [top])
    elif kind == "same":
        a, b = top, top - 1
    elif kind == "squares":
        a = rng.choice([v for v in [4, 8, 9, 16, 27, 32, 64, 81, 243, 625, 1024, 6561, 8192] if v <= top] or [1])
    elif kind == "primes":
        a = rng.choice(primes[-6:])
    elif kind == "few":
        a = rng.choice([v for v in [4, 6, 12, top] if v <= top] or [1])
        b = rng.choice([0, a - 1])
    elif kind == "never":
        a = top - top % 2
        b = i % a
    elif kind == "one":
        a = 1 if rng.random() < 0.5 else a
    if b is None:
        b = rng.randint(0, a - 1)
    print(a, b)

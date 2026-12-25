import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
d = rng.randint(-n, n)
if kind == "home":
    d = n % 2
elif kind == "near":
    d = rng.choice([-1, 1]) * rng.randint(0, min(n, 6))
elif kind == "end":
    d = rng.choice([-n, n])
elif kind == "almost":
    d = rng.choice([-1, 1]) * max(0, n - 2)
if kind not in ("odd", "far") and (n - d) % 2:
    d += 1 if d < 0 else -1
if kind == "odd" and (n - d) % 2 == 0:
    d += 1 if d < 0 else -1
if kind == "far":
    d = rng.choice([-1, 1]) * min(100000, n + rng.choice([1, 2, 3, 4]))
big = 10**6
gold = [rng.randint(0, big) for _ in range(n + 1)]
if kind == "home":
    gold = [big] * (n + 1)
elif len(A) > 3 and A[3] == "one":
    keep = rng.randint(min(abs(d), n), n)
    gold = [big if i == keep else 0 for i in range(n + 1)]
elif len(A) > 3 and A[3] == "low":
    gold = [rng.randint(1, big) if i < abs(d) + 6 else 0 for i in range(n + 1)]
print(n, d)
print(*gold)

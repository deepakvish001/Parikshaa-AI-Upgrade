import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, max(1, min(n, 5)))
if kind == "mixed":
    a = [rng.choice([0, 100, 50, rng.randint(1, 99)]) for _ in range(n)]
elif kind == "bits":
    a = [rng.choice([0, 100, 100, 100]) for _ in range(n)]
elif kind == "full":
    a = [100] * n
elif kind == "none":
    a = [0] * n
elif kind == "one":
    a = [rng.randint(0, 100) for _ in range(n)]
    k = 1
elif kind == "whole":
    a = [rng.randint(1, 100) for _ in range(n)]
    k = n
elif kind == "high":
    a = [rng.randint(90, 100) for _ in range(n)]
elif kind == "half":
    a = [rng.randint(95, 100) for _ in range(n)]
    k = rng.randint(n // 3, n // 2)
elif kind == "two":
    a = [rng.randint(1, 100) for _ in range(n)]
    k = 2
elif kind == "root":
    a = [100 if rng.random() < 0.99 else 0 for _ in range(n)]
    k = rng.randint(200, 400)
else:
    a = [rng.randint(0, 100) for _ in range(n)]
print(n, k)
print(*a)

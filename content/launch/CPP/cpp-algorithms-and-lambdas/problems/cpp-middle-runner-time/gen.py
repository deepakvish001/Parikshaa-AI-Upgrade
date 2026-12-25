import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
hi = {"small": 5, "wide": 1000000}.get(kind, 30)
if kind == "same":
    t = [rng.randint(1, 1000000)] * n
elif kind == "two":
    t = [rng.choice([1, 1000000]) for _ in range(n)]
elif kind == "skew":
    t = [1] * (n // 2 + 1) + [1000000] * (n - n // 2 - 1)
    rng.shuffle(t)
else:
    t = [rng.randint(1, 1000000 if kind in ("sorted", "rev") else hi) for _ in range(n)]
if kind == "sorted":
    t.sort()
if kind == "rev":
    t.sort(reverse=True)
print(n)
print(*t)

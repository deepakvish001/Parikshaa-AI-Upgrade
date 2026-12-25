import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = {"zero": 0, "all": 2000, "one": 1}.get(kind, rng.randint(1, 5))
print(n, k)
if kind == "same":
    v = [rng.randint(-1000, 1000)] * n
elif kind == "asc":
    v = sorted(rng.randint(-1000, 1000) for _ in range(n))
elif kind == "neg":
    v = [rng.randint(-1000, -1) for _ in range(n)]
elif kind == "wide":
    v = [rng.randint(-1000, 1000) for _ in range(n)]
else:
    v = [rng.randint(-3, 6) for _ in range(n)]
print(*v)

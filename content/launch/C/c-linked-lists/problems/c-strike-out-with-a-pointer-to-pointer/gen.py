import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "mix":
    n = rng.randint(1, n)
    q = rng.randint(1, q)
if kind == "same":
    v = [1000000] * n
    asked = [rng.choice([1000000, 5]) for _ in range(q)]
elif kind == "none":
    v = [rng.randint(1, 1000) for _ in range(n)]
    asked = [rng.randint(5000, 1000000) for _ in range(q)]
elif kind == "wide":
    v = [rng.randint(1, 800) for _ in range(n)]
    asked = [rng.randint(1, 800) for _ in range(q)]
elif kind == "runs":
    v = []
    while len(v) < n:
        v += [rng.randint(1, 50)] * rng.randint(1, 40)
    v = v[:n]
    asked = [rng.randint(1, 50) for _ in range(q)]
else:
    v = [rng.randint(1, 4) for _ in range(n)]
    asked = [rng.randint(1, 5) for _ in range(q)]
print(n, q)
print(*v)
print(*asked)

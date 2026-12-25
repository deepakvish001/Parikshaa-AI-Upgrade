import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 500
print(n, q)
if kind == "full":
    print(*[rng.choice([498, 499, 500]) for _ in range(n)])
elif kind == "empty":
    print(*[rng.choice([0, 0, 1, 2]) for _ in range(n)])
else:
    print(*[rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    a = rng.randint(1, n)
    b = a if kind == "self" and rng.randint(0, 1) else rng.randint(1, n)
    if kind in ("full", "empty"):
        x = rng.randint(-2, 3)
    elif kind == "neg":
        x = rng.randint(-1000, 100)
    else:
        x = rng.choice([rng.randint(-20, 600), rng.randint(1, 60)])
    print(a, b, x)

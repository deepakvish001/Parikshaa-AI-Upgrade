import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
m = 8 if n > 100 else rng.randint(1, 4)
top = 100 if n > 100 else rng.randint(1, 6)
hi = {"ties": 3, "same": 1, "full": 100000, "full2": 100000, "out": 5, "clean": 50, "short": 900}.get(kind, 8)
p = {"out": 0.8, "allout": 1.0, "clean": 0.0, "short": 0.05}.get(kind, 0.2)
if kind == "short":
    n, q = min(n, 40000), min(q, 40000)
print(n, q, m, top)
letters = "abc" if n <= 100 else "abcdefghijklmnopqrstuvwxyz"
width = 2 if n <= 100 else (3 if kind == "short" else 5)
for _ in range(n):
    name = "".join(rng.choice(letters) for _ in range(rng.randint(1, width)))
    print(name, rng.randint(1, hi), rng.randint(1, m), 1 if rng.random() < p else 0)
for _ in range(q):
    if kind == "short":
        a, b = rng.randint(1, 9), rng.randint(900, 999)
    else:
        a, b = sorted([rng.randint(1, hi + 1), rng.randint(1, hi + 1)])
        a, b = min(a, 100000), min(b, 100000)
    print(a, b)

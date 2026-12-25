import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
belled = 0
for i in range(n):
    if kind == "front":
        w, b = (1000, 1) if i < n // 2 else (1, 0)
    elif kind == "heavy":
        w, b = (1000, 0) if i < n // 2 else (1, 0)
    elif kind == "bells":
        w, b = rng.randint(1, 10), 1 if rng.random() < 0.8 else 0
    else:
        w, b = rng.randint(1, 10), 1 if rng.random() < 0.3 else 0
    belled += b
    print(w, b)
for i in range(q):
    if kind in ("front", "heavy"):
        t = 2 if i == 0 else 4
    else:
        t = rng.randint(1, 4)
    if t == 1:
        b = rng.randint(0, 1)
        belled += b
        print(1, rng.randint(1, 10), b)
    elif t == 2:
        print(2, 500 if kind in ("front", "heavy") else rng.randint(1, 12))
    elif t == 3:
        print(3, rng.randint(1, belled + 1), rng.randint(1, 5))
    else:
        print(4)

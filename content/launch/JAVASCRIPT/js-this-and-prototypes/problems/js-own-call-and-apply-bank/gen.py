import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    f = 0 if kind == "nofile" else rng.randint(1, 9) if kind == "file" or rng.randint(0, 1) else 0
    b = 0 if kind == "poor" else 10**6 if kind in ("long", "big") else rng.randint(0, 20)
    print(b, f)
total = 0
for i in range(q):
    way = "apply" if kind in ("apply", "long") else rng.choice(["call", "apply"])
    job = rng.choice(["add", "take", "count"])
    if kind == "poor":
        job = rng.choice(["take", "take", "add"])
    if kind == "long":
        job = rng.choice(["add", "count"])
        k = 50000 if i < 4 else 0
    elif kind == "empty":
        k = 0
    elif kind == "big":
        k = rng.randint(0, 90)
    else:
        k = rng.randint(0, 4)
    hi = 1000 if kind == "big" else 9
    print(way, job, rng.randint(1, 1 if kind == "same" else n), k, *[rng.randint(0, hi) for _ in range(k)])

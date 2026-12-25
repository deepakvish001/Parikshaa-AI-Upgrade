import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q = A[1], A[2]
kind = A[3] if len(A) > 3 else "mix"
print(n, q)
for i in range(n):
    t = rng.randint(1, 4)
    r = rng.randint(1, 9)
    if kind == "atlas": t = 4
    if kind == "child": t, r = 2, rng.choice([1, 3, 5, 7])
    if kind == "rare": t = rng.choice([3, 4])
    if kind == "big": r = rng.randint(999000, 1000000)
    print(t, r)
for i in range(q):
    d = rng.choice([0, 0, 1, 2, 3, 5, 7, 11])
    if kind == "big": d = rng.randint(999000, 1000000)
    if kind == "child": d = rng.choice([1, 3, 5, 9])
    print(rng.randint(1, n), d)

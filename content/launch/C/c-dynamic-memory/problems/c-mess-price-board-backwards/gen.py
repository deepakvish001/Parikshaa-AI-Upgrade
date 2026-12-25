import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for i in range(t):
    n = {"full": hi, "none": 0, "one": 1}.get(kind, rng.randint(0, hi))
    if kind == "mix0":
        n = 0 if i % 2 else hi
    print(n, *[100000 if kind == "full" else rng.randint(1, 9) for _ in range(n)])

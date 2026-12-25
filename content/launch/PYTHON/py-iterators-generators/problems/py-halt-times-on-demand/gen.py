import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
hi = {"mix": 500, "zeros": 1, "big": 500, "zero": 0}[kind]
start = 0 if kind == "zero" else 1439 if kind == "big" else rng.randint(0, 1439)
print(start, n, q)
if n:
    print(*[500 if kind == "big" else rng.randint(0, hi) for _ in range(n)])

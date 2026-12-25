import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
hi = {"mix": 100, "zeros": 1, "heavy": 100, "allzero": 0}[kind]
w = [100 if kind == "heavy" else rng.randint(0, hi) for _ in range(n)]
print(n)
if w:
    print(*w)

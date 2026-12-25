import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
hi = 8 if kind == "small" else 1000
a, b, k = rng.randint(0, hi), rng.randint(0, hi), rng.randint(0, hi)
if kind == "same":
    b = a
if kind == "max":
    a, b, k = 1000, 1000, 1000
if kind == "bfirst":
    a, b = min(a, b), max(a, b)
if kind == "afirst":
    a, b = max(a, b), min(a, b)
if kind == "zero":
    a = 0
print(a, b, k)

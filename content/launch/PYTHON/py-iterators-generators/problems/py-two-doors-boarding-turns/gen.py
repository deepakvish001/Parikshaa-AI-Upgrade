import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, s, kind = A[1], A[2], A[3]
a, b = rng.randint(1, 4), rng.randint(1, 4)
if kind == "wide":
    a, b = 10, 10
if kind == "ones":
    a, b = 1, 1
if kind == "odd":
    a, b = 7, 3
hi = 3 if kind == "same" else 9999
print(a, b)
print(m, *[rng.randint(0, hi) for _ in range(m)])
print(s, *[rng.randint(0, hi) for _ in range(s)])

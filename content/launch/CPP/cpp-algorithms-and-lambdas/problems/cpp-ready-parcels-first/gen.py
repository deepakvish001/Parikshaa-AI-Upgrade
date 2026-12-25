import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    r, e = rng.randint(0, 1), rng.randint(0, 1)
    if kind == "allready":
        r = 1
    if kind == "none":
        r = 0
    if kind == "noexpress":
        e = 0
    if kind == "rev":
        r = 1 if i >= n // 2 else 0
        e = 1 if i >= 3 * n // 4 else 0
    if kind == "front":
        r, e = (1, 1) if i < n // 2 else (rng.randint(0, 1), rng.randint(0, 1))
    print(rng.randint(1, 5 if kind == "same" else 99999), r, e)

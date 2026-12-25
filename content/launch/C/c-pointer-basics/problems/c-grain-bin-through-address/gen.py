import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = 100000 if kind in ("big", "full") else 10
if kind == "full":
    print(100000, 100000)
elif kind == "empty":
    print(0, 0)
else:
    print(rng.randint(0, hi), rng.randint(0, hi))
print(q)
for _ in range(q):
    w = 1 if kind == "wheat" else rng.randint(1, 2)
    if kind == "full":
        k = 100000
    elif kind == "drain":
        k = rng.randint(-hi, 0)
    elif kind == "zero":
        k = 0
    else:
        k = rng.randint(-hi, hi)
    print(w, k)

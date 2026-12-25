import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "single":
    n = 1
print(n, q)
top = 1000000000 if kind in ("huge", "drain") else 20
print(*[top if kind == "huge" else rng.randint(0, top) for _ in range(n)])
for _ in range(q):
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    if kind == "self":
        b = a
    if kind in ("clash", "huge", "drain") and n > 1:
        b = a % n + 1
    if kind == "drain":
        a, b, x, y = 1, min(2, n), top, 0
    elif kind == "huge":
        a, b, x, y = 1, min(2, n), 0, top
    elif kind == "zero":
        x, y = 0, 0
    else:
        x, y = rng.randint(0, top), rng.randint(0, top)
    print(a, b, x, y)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 10**9 if n > 20 else 9
def box():
    a, b = rng.randint(1, V), rng.randint(1, V)
    return (min(a, b), max(a, b))
p = [box() for _ in range(n)]
if kind == "narrow":
    p = [(x, min(V, x + rng.randint(0, 1))) for x, _ in p]
if kind == "point":
    p = [(x, x) for x, _ in p]
if kind == "common":
    mid = rng.randint(1, V)
    p = [(rng.randint(1, mid), rng.randint(mid, V)) for _ in range(n)]
if kind == "two":
    lo = (1, rng.randint(1, 3))
    hi = (V - rng.randint(0, 2), V)
    p = [rng.choice([lo, hi, (1, V)]) for _ in range(n)]
if kind == "zigzag":
    p = [(1, 2) if i % 2 == 0 else (V - 1, V) for i in range(n)]
if kind == "same":
    p = [box()] * n
if kind == "sorted":
    p = sorted(p)
if kind == "firstfree":
    p[0] = (1, V)
print(n)
for x, y in p:
    print(x, y)

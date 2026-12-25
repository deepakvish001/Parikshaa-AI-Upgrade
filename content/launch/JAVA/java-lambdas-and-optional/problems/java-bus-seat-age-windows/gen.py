import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 8 if kind in ("tiny", "edge") else 120
def window():
    x, y = sorted([rng.randint(0, top), rng.randint(0, top)])
    return (x, y)
a, b = window(), window()
if kind == "same":
    b = a
if kind == "full":
    a, b = (0, 120), (0, 120)
if kind == "point":
    a = (a[0], a[0])
print(*a)
print(*b)
print(n, q)
def age():
    if kind == "edge":
        return rng.choice([a[0], a[1], b[0], b[1], max(0, a[0] - 1), min(120, a[1] + 1)])
    return rng.randint(0, top)
print(*[age() for _ in range(n)])
for _ in range(q):
    c = rng.choice(["in", "out", "both", "any", "board"])
    print(c, age()) if c == "board" else print(c)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "gate", "temple", "west", "south", "dot", "wall", "line"):
    n, m = rng.randint(0, 8), rng.randint(0, 8)
    if kind == "line":
        m = 0
    x1, x2 = sorted((rng.randint(0, n), rng.randint(0, n)))
    y1, y2 = sorted((rng.randint(0, m), rng.randint(0, m)))
    if kind == "gate":
        x1 = y1 = 0
    elif kind == "temple":
        x2, y2 = n, m
    elif kind == "west":
        x1 = 0
    elif kind == "south":
        y1 = 0
    elif kind == "dot":
        x2, y2 = x1, y1
    elif kind == "wall":
        x1, x2 = 0, n
        if rng.random() < 0.5:
            x2 = rng.randint(0, n)
else:
    n = m = 200000 - rng.randint(0, 3)
    x1, y1, x2, y2 = 1, 1, n - 1, m - 1
    if kind == "block":
        x1, y1 = rng.randint(1, 50000), rng.randint(1, 50000)
        x2, y2 = rng.randint(100000, n), rng.randint(100000, m)
    elif kind == "south":
        y1 = 0
        x1 = rng.randint(1, 100)
    elif kind == "west":
        x1 = 0
        y1 = rng.randint(1, 100)
    elif kind == "dot":
        x1 = x2 = n // 2
        y1 = y2 = m // 2
    elif kind == "thin":
        m = rng.randint(1, 20)
        x1, x2 = 1, n - 1
        y1, y2 = 1, max(1, m - 1)
    elif kind == "end":
        x2, y2 = n, m
        x1, y1 = rng.randint(1, n), rng.randint(1, m)
print(n, m)
print(x1, y1, x2, y2)

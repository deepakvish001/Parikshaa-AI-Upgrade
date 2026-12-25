import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, d, top = A[2], A[3], A[4], A[5]
print(n)
for i in range(n):
    a, w = rng.randint(-m, m), rng.randint(1, top)
    x, y = sorted([rng.randint(-d, d), rng.randint(-d, d)])
    if kind == "free":
        x, y = -d, d
    elif kind == "stay":
        x, y = 0, 0
    elif kind == "forced":
        x = y
    elif kind == "forward":
        x, y = sorted([rng.randint(0, d), rng.randint(0, d)])
    elif kind == "zig":
        a = m if i % 2 == 0 else -m
        x, y = -d, d
    elif kind == "march":
        a, x, y, w = -m, d, d, top
    elif kind == "away":
        a, x, y, w = m if i < n // 2 else -m, -d, d, top
    elif kind == "build":
        w = 1 if i < n // 2 else top
        a = rng.randint(-m, m) if i < n // 2 else (m if i % 2 == 0 else -m)
        x, y = -1 if d else 0, 1 if d else 0
    elif kind == "climb":
        a, x, y = i * (m // n), -d, d
    elif kind == "fall":
        a, x, y = -i * (m // n), -d, d
    if i == 0:
        print(a, w)
    else:
        print(a, w, x, y)

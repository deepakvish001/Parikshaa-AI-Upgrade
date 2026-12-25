import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 9 if n <= 10 else 100
print(n)
for i in range(1, n + 1):
    t, w = rng.randint(1, top), rng.randint(1, top)
    p = rng.randint(0, i - 1)
    if kind == "free":
        p = 0
    elif kind == "chain":
        p = i - 1
    elif kind == "star":
        p = 1 if i > 1 else 0
        if i == 1:
            t, w = top, 1
    elif kind == "hidden":
        p = i - 1 if i % 2 == 0 else 0
        if i % 2:
            t, w = top, rng.randint(1, 2)
        else:
            t, w = 1, top
    elif kind == "deep":
        p = max(0, i - rng.randint(1, 3))
    elif kind == "equal":
        t, w = 3, 3
    elif kind == "lastgold":
        p = i - 1
        t, w = (1, top) if i == n else (rng.randint(top // 2 + 1, top), 1)
    elif kind == "few":
        p = 0 if i <= 3 else rng.randint(1, 3)
    elif kind == "max":
        p = 0 if i <= 2 else i - 2
        t, w = 100, 100
    print(t, w, p)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(1, n + 1):
    f = rng.randint(1, 100)
    s = rng.randint(0, 100 - f)
    b = rng.randint(1, i)
    if kind == "first":
        b = 1
        f = rng.randint(1, 60)
        s = rng.randint(0, 20)
    elif kind == "self":
        b = i
    elif kind == "nostay":
        s = 0
        f = rng.randint(1, 99)
    elif kind == "noback":
        s = 100 - f
    elif kind == "hard":
        f, s, b = 1, 0, 1
    elif kind == "near":
        b = max(1, i - rng.randint(0, 2))
    elif kind == "sure":
        f, s = 100, 0
    print(f, s, b)
for k in range(q):
    if kind in ("first", "hard") or rng.random() < 0.2:
        x, y = 1, n + 1
    else:
        x = rng.randint(1, n)
        y = rng.randint(x + 1, n + 1)
    print(x, y)

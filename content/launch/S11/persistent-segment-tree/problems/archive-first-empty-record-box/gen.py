import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(1, q + 1):
    t = 1 if rng.random() < 0.7 else 2
    v = rng.randint(0, i - 1)
    p = rng.randint(1, n)
    if kind == "latest":
        v = i - 1
    elif kind == "stack":
        v, t, p = i - 1, 1, 1
    elif kind == "end":
        v = max(0, i - rng.randint(1, 3))
        p = rng.randint(max(1, n - 3), n)
    elif kind == "near":
        v = rng.randint(max(0, i - 4), i - 1)
        p = rng.randint(1, min(n, 5))
    elif kind == "branch":
        if i <= q // 2:
            v, t, p = i - 1, 1, 1
        else:
            v, p = q // 2 - rng.randint(0, 3), rng.randint(1, min(n, q // 2))
    elif kind == "clear":
        v = i - 1 if rng.random() < 0.9 else rng.randint(0, i - 1)
        t = 1 if i % 3 else 2
        p = rng.randint(1, min(n, 6))
    print(t, v, p)

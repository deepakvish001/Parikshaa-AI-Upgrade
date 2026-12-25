import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "small":
        n, q, top = rng.randint(1, size), rng.randint(1, size), 30
        g = rng.randint(0, 8)
    else:
        n, q, top = size, size, 10**9
        g = 0 if kind == "nofree" else rng.randint(1, 10**6)
    come, go = [], []
    for _ in range(n):
        x = rng.randint(0, top - 1)
        if kind == "long":
            x = rng.randint(0, top // 10)
            y = rng.randint(top - top // 10, top)
        elif kind == "short":
            y = min(top, x + rng.randint(1, 2 * g + 1))
        else:
            y = rng.randint(x + 1, top)
        come.append(x)
        go.append(y)
    a, b = [], []
    for _ in range(q):
        x, y = sorted(rng.sample(range(top + 1), 2))
        if kind == "long":
            x, y = rng.randint(0, 1000), top - rng.randint(0, 1000)
        a.append(x)
        b.append(y)
    print(n, q, g)
    print(*come)
    print(*go)
    print(*a)
    print(*b)

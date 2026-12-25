import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
top = 30 if kind in ("small", "chain", "pairs", "star") else 10**6
d = [rng.randint(1, top) for _ in range(n)]
g = [0] * n
if kind in ("mentors", "small"):
    for i in range(1, n):
        for j in range(i):
            if rng.random() < (0.15 if kind == "mentors" else 0.3):
                g[i] |= 1 << j
elif kind == "chain":
    for i in range(1, n):
        if rng.random() < 0.6:
            g[i] = 1 << (i - 1)
elif kind == "star":
    for i in range(1, n):
        g[i] = 1
elif kind == "big":
    d = [10**6 - rng.randint(0, 3) for _ in range(n)]
print(n, m)
print(*d)
print(*g)
for _ in range(m):
    need = rng.randint(1, 2) if n > 1 else 1
    size = rng.randint(need, n)
    if kind in ("pairs", "small", "mentors"):
        size = rng.randint(need, min(n, 3))
    if kind == "two":
        need = 2 if n > 1 else 1
        size = need
    if kind == "big":
        need, size = (2 if n > 1 else 1), min(n, 2 + rng.randrange(2))
    if kind == "wide":
        size = rng.randint(max(need, n // 2), n)
    mask = sum(1 << i for i in rng.sample(range(n), size))
    print(need, mask)

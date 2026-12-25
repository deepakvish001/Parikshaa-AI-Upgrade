import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "path":
    up = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    up = [(1, i) for i in range(2, n + 1)]
elif kind == "broom":
    up = [(i, i + 1) for i in range(1, n // 2)] + [(max(1, n // 2), i) for i in range(n // 2 + 1, n + 1)]
elif kind == "binary":
    up = [(i // 2, i) for i in range(2, n + 1)]
elif kind == "comb":
    up = [(max(1, i - 2), i) for i in range(2, n + 1)]
else:
    up = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
name = list(range(1, n + 1))
rng.shuffle(name)
print(n, q)
for u, v in up:
    a, b = name[u - 1], name[v - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
for _ in range(q):
    if kind == "path":
        s = name[rng.randint(0, n // 20)]
        t = name[rng.randint(n - 1 - n // 20, n - 1)]
    elif rng.random() < 0.15:
        s = t = rng.randint(1, n)
    else:
        s, t = rng.randint(1, n), rng.randint(1, n)
    print(s, t)

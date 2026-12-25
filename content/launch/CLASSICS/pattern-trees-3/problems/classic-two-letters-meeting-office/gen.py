import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = rng.randint(1, 10) if n < 1000 else 10
up = [0] * (n + 1)
arm = []
for v in range(2, n + 1):
    if kind == "path":
        up[v] = v - 1
    elif kind == "star":
        up[v] = 1
    elif kind == "forest":
        up[v] = 0 if rng.random() < 0.2 else rng.randint(1, v - 1)
    elif kind == "deep":
        up[v] = v - 1 if rng.random() < 0.9 else rng.randint(max(1, v - 5), v - 1)
    elif kind in ("fork", "lopsided"):
        stem = max(1, n // 5)
        cut = stem + (n - stem) // (2 if kind == "fork" else 20)
        if v <= stem:
            up[v] = v - 1
        elif v == cut + 1:
            up[v] = stem
        else:
            up[v] = v - 1
    elif kind == "two":
        up[v] = 0 if v == 2 else v - 2
    else:
        up[v] = rng.randint(1, v - 1)
name = [0] + rng.sample(range(1, n + 1), n)
out = [0] * (n + 1)
for v in range(1, n + 1):
    out[name[v]] = name[up[v]]
print(n, q)
print(*out[1:])
low = lambda: name[rng.randint(max(1, n - 2), n)]
for k in range(q):
    if kind in ("fork", "lopsided") and k < 5:
        stem = max(1, n // 5)
        cut = stem + (n - stem) // (2 if kind == "fork" else 20)
        a, b = name[max(1, cut - k)], name[max(1, n - k)]
    elif n >= 1000 and kind in ("path", "two", "deep"):
        a, b = low(), name[rng.randint(1, 3)] if k % 2 else low()
    elif rng.random() < 0.1:
        a = b = name[rng.randint(1, n)]
    else:
        a, b = name[rng.randint(1, n)], name[rng.randint(1, n)]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)

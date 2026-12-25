import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, W, R = A[1], A[2], A[3], A[4]
par = []
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "binary":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    par = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "spiders":
    par = [1 if i % 200 == 2 else i - 1 for i in range(2, n + 1)]
elif kind == "deep":
    par = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
label = list(range(1, n + 1))
rng.shuffle(label)
edges = []
for i, p in enumerate(par):
    a, b = label[i + 1], label[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    edges.append((a, b, W if kind in ("path", "star") and R % 2 == 0 else rng.randint(1, W)))
rng.shuffle(edges)
mode = R % 5
if mode == 0:
    r = [R] * n
elif mode == 1:
    r = [rng.randint(0, R) for _ in range(n)]
elif mode == 2:
    r = [rng.choice([0, 1, R]) for _ in range(n)]
elif mode == 3:
    r = [10**9] * n
else:
    r = [rng.randint(R // 2, R) for _ in range(n)]
print(n)
print(*r)
for e in edges:
    print(*e)

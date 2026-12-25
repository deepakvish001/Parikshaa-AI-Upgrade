import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


kind, n = A[1], A[2]
top = 100
w = [rng.randint(0, top) for _ in range(n)]
s = [rng.randint(0, top) for _ in range(n)]
lengths = [rng.randint(1, top) for _ in range(n - 1)]
if kind in ("star", "bigstar", "broom"):
    up = [1] * (n - 1)
    if kind == "broom":
        up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind in ("path", "random", "binary", "deep"):
    up = list(parents(n, kind))
elif kind == "arms":
    up = [1 if i <= n // 3 + 1 else i - n // 3 for i in range(2, n + 1)]
else:
    up = list(parents(n, "random"))
if kind == "zero":
    w = [0 if rng.random() < 0.8 else rng.randint(1, 3) for _ in range(n)]
elif kind == "tiny":
    w = [rng.randint(0, 2) for _ in range(n)]
    s = [rng.randint(0, 2) for _ in range(n)]
    lengths = [rng.randint(1, 2) for _ in range(n - 1)]
elif kind == "bigstar":
    w = [100] * n
    s = [100] * n
    lengths = [rng.randint(90, 100) for _ in range(n - 1)]
elif kind == "max":
    w = [100] * n
    s = [100] * n
    lengths = [100] * (n - 1)
print(n)
print(*w)
print(*s)
if n > 1:
    print(*up)
    print(*lengths)

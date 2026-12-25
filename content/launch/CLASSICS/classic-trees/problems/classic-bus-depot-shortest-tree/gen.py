import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
n = 1 if kind == "one" else rng.randint(2, size) if kind in ("random", "deep") else size
up = [0] * (n + 1)
for v in range(2, n + 1):
    if kind == "path" or kind == "evenpath":
        up[v] = v - 1
    elif kind == "star":
        up[v] = 1
    elif kind == "deep":
        up[v] = rng.randint(max(1, v - 3), v - 1)
    elif kind == "broom":
        up[v] = v - 1 if v <= n // 2 else n // 2
    elif kind == "double":
        up[v] = 1 if v == 2 else 1 + v % 2
    elif kind == "binary":
        up[v] = v // 2
    else:
        up[v] = rng.randint(1, v - 1)
name = list(range(1, n + 1))
rng.shuffle(name)
roads = []
for v in range(2, n + 1):
    a, b = name[v - 1], name[up[v] - 1]
    roads.append((a, b) if rng.random() < 0.5 else (b, a))
rng.shuffle(roads)
print(n)
for a, b in roads:
    print(a, b)

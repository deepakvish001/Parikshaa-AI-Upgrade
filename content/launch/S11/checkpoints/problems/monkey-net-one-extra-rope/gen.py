import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edges = []
if kind == "path":
    edges = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    edges = [(1, i) for i in range(2, n + 1)]
elif kind == "twin":
    # two equal strings under knot 1: the second keeper already wins
    if n % 2 == 0:
        n -= 1
    h = (n - 1) // 2
    for s in (0, h):
        prev = 1
        for i in range(h):
            edges.append((prev, 2 + s + i))
            prev = 2 + s + i
elif kind == "broom":
    h = n // 2
    edges = [(i, i + 1) for i in range(1, h)] + [(h, i) for i in range(h + 1, n + 1)]
elif kind == "comb":
    h = n // 2
    edges = [(i, i + 1) for i in range(1, h)] + [(rng.randint(1, h), i) for i in range(h + 1, n + 1)]
elif kind == "binary":
    edges = [(i // 2, i) for i in range(2, n + 1)]
elif kind == "deep":
    edges = [(rng.randint(max(1, i - 3), i - 1), i) for i in range(2, n + 1)]
else:
    edges = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
label = list(range(1, n + 1))
if kind != "path" or A[0] % 2 == 0:
    tail = label[1:]
    rng.shuffle(tail)
    label = [1] + tail
rng.shuffle(edges)
print(n)
for a, b in edges:
    x, y = label[a - 1], label[b - 1]
    if rng.random() < 0.5:
        x, y = y, x
    print(x, y)

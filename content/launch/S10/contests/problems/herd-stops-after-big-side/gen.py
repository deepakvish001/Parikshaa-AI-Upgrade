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


n, kind = A[1], A[2]
pairs = []
if kind == "path":
    pairs = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    pairs = [(1, i) for i in range(2, n + 1)]
elif kind == "broom":
    pairs = [(i, i + 1) if i < n // 2 else (n // 2, i + 1) for i in range(1, n)]
elif kind == "arms":
    k = max(1, int(A[3]))
    pairs = [(1 if i - k < 2 else i - k, i) for i in range(2, n + 1)]
elif kind == "cater":
    half = (n + 1) // 2
    pairs = [(i - 1, i) if i <= half else (i - half, i) for i in range(2, n + 1)]
else:
    pairs = [(p, i + 2) for i, p in enumerate(parents(n, kind))]
names = list(range(1, n + 1))
if kind != "path" or A[0] % 2:
    rng.shuffle(names)
rng.shuffle(pairs)
print(n)
for u, v in pairs:
    a, b = names[u - 1], names[v - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)

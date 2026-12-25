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
top = A[3] if len(A) > 3 else 10**18
pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
rng.shuffle(pairs)
if kind == "complete":
    lanes = pairs
elif kind == "cycle":
    lanes = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(1, 2)]
elif kind == "tree":
    lanes = [(p, i) for i, p in enumerate(parents(n, "random"), 2)]
elif kind == "star":
    lanes = [(1, i) for i in range(2, n + 1)]
elif kind == "empty":
    lanes = []
elif kind == "dense":
    lanes = pairs[:len(pairs) * 3 // 4]
else:
    lanes = pairs[:rng.randint(1, min(len(pairs), n + n // 2))]
s = rng.randint(1, n)
t = s if rng.random() < 0.4 else rng.randint(1, n)
k = top if len(A) > 4 else rng.randint(max(0, top // 2), top)
print(n, len(lanes), s, t, k)
for a, b in lanes:
    print(a, b)

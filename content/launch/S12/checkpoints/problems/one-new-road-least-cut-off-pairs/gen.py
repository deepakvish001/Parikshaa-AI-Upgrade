import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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
roads = []
if kind == "tree":
    roads = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
elif kind == "path":
    roads = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    roads = [(1, i) for i in range(2, n + 1)]
elif kind == "ring":
    roads = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "double":
    for i, p in enumerate(parents(n, "random")):
        roads.append((p, i + 2))
        if rng.random() < 0.5:
            roads.append((i + 2, p))
elif kind == "sparse":
    roads = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
    for _ in range(max(1, n // 6)):
        a = rng.randint(2, n)
        b = rng.randint(max(1, a - 3), a)
        if a != b:
            roads.append((a, b))
elif kind == "dense":
    roads = [(p, i + 2) for i, p in enumerate(parents(n, "random"))]
    want = min(60000, 3 * n)
    while len(roads) < want:
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            roads.append((a, b))
elif kind == "broom":
    half = n // 2
    roads = [(i, i + 1) for i in range(1, half)] + [(half, i) for i in range(half + 1, n + 1)]
elif kind == "spider":
    arm = max(1, (n - 1) // 4)
    for i in range(2, n + 1):
        roads.append((1 if (i - 2) % arm == 0 else i - 1, i))
elif kind == "rings":
    # small rings hung on a chain of bridges
    last, i = 1, 1
    while i < n:
        i += 1
        roads.append((last, i))
        size = rng.randint(1, 4)
        if i + size - 1 <= n and size >= 3:
            for j in range(i, i + size - 1):
                roads.append((j, j + 1))
            roads.append((i + size - 1, i))
            i += size - 1
        last = i
elif kind == "heavyleaf":
    # a big ring at one end of a long tail, plus many single leaves
    k = n // 3
    roads = [(i, i % k + 1) for i in range(1, k + 1)] if k >= 3 else [(i, i + 1) for i in range(1, k)]
    last = max(1, k)
    for i in range(max(1, k) + 1, n + 1):
        if i <= 2 * k:
            roads.append((last, i))
            last = i
        else:
            roads.append((last, i))
label = perm(n)
rng.shuffle(roads)
print(n, len(roads))
for a, b in roads:
    if rng.random() < 0.5:
        a, b = b, a
    print(label[a - 1], label[b - 1])

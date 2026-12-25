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


n, m, kind, top = A[1], A[2], A[3], A[4]
shape = {"path": "path", "star": "star", "deep": "deep"}.get(kind, "random")
name = perm(n)
rows = []
half = max(1, n // 2)
for i, p in enumerate(parents(n, shape)):
    rows.append([i + 2, p, rng.randint(1, top), rng.randint(0, 1)])
while len(rows) < m and n > 1:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "near":
        v = min(n, max(1, u + rng.randint(-3, 3)))
    if u != v:
        rows.append([u, v, rng.randint(1, top), rng.randint(0, 1)])
for i, row in enumerate(rows):
    u, v, c, s = row
    if kind == "plastic":
        row[3] = 0
    elif kind == "steel":
        row[3] = 1
    elif kind == "few":
        row[3] = 1 if rng.random() < 0.1 else 0
    elif kind == "groups":
        # plastic only inside small groups, so some steel pipes are always needed
        row[3] = 0 if u % 5 == v % 5 and rng.random() < 0.7 else 1
    elif kind == "path" or kind == "star" or kind == "deep":
        # the shape is there in both materials
        row[3] = 0 if i < n - 1 else 1
    elif kind == "halves":
        # cheap plastic inside two halves, very dear plastic between them
        if (u <= half) != (v <= half):
            row[2] = max(1, top - rng.randint(0, top // 9))
        else:
            row[2] = rng.randint(1, max(1, top // 3))
    elif kind == "dearsteel":
        row[2] = rng.randint(max(1, top // 2), top) if s else rng.randint(1, max(1, top // 2))
    elif kind == "cheapsteel":
        row[2] = rng.randint(1, max(1, top // 2)) if s else rng.randint(max(1, top // 2), top)
    elif kind == "flat":
        row[2] = top
rng.shuffle(rows)
print(n, len(rows))
for u, v, c, s in rows:
    print(name[u - 1], name[v - 1], c, s)

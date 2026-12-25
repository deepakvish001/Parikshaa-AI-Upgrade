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


def tree(n, kind):
    p = parents(n, kind) if n > 1 else []
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    E = []
    for i, q in enumerate(p):
        e = [lab[q - 1], lab[i + 1]]
        rng.shuffle(e)
        E.append(e)
    rng.shuffle(E)
    return E
# Args: seed n kind q. kind is a tree shape, or one of the aimed modes:
# "line": a path with joint 1 at one end, so it is deeper than any short jump table.
# "tail": a long handle from joint 1 with a bush at the far end; every question is in the bush.
# "same": a random tree where factories and the substation repeat or coincide.
# "far": a line of the longest trenches, questions from one end to two joints at the other.
n, kind, q = A[1], A[2], A[3]
print(n, q)
if kind == "line":
    for i in range(1, n):
        print(i, i + 1, rng.randint(1, 10000))
    for _ in range(q):
        print(rng.randint(n - 50, n), rng.randint(1, 50), rng.randint(1, n))
elif kind == "tail":
    h = n - 200
    for i in range(2, n + 1):
        print(i - 1 if i <= h else rng.randint(h, i - 1), i, rng.randint(1, 10000))
    for _ in range(q):
        print(rng.randint(h, n), rng.randint(h, n), rng.randint(h, n))
elif kind == "same":
    for e in tree(n, "deep"):
        print(*e, rng.randint(1, 10000))
    for _ in range(q):
        x, y = rng.randint(1, n), rng.randint(1, n)
        print(*rng.choice([(x, x, y), (x, y, x), (y, x, x), (x, x, x)]))
elif kind == "far":
    for i in range(1, n):
        print(i, i + 1, 10000)
    for _ in range(q):
        print(rng.choice([1, n]), rng.randint(n // 2 - 3, n // 2 + 3), rng.choice([1, n]))
else:
    for e in tree(n, kind):
        print(*e, rng.randint(1, 10000))
    for _ in range(q):
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, n))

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


def build(shape):
    # a shape is the list of its child shapes; parents are numbered before children
    par, todo = [], [shape]
    for i, node in enumerate(todo, 1):
        for child in node:
            todo.append(child)
            par.append(i)
    return par


def path(length):
    node = []
    for _ in range(length - 1):
        node = [node]
    return node


n, kind = A[1], A[2]
leaf = []
if kind in ("random", "deep", "binary", "path", "star"):
    par = parents(n, kind)
elif kind in ("look", "xor", "twins"):
    if kind == "look":
        a = [[leaf, leaf], leaf]
        b = [[leaf], [leaf]]
        pool = [a, b]
    elif kind == "xor":
        pool = [leaf, [leaf, leaf]]
    else:
        base = [[leaf], [leaf, leaf]]
        pool = [base]
    size = [len(build(s)) + 1 for s in pool]
    root, used, i = [], 1, 0
    while used + size[i % len(pool)] <= n:
        root.append(pool[i % len(pool)])
        used += size[i % len(pool)]
        i += 1
    root += [leaf] * (n - used if kind != "xor" else 0)
    par = build(root)
    n = len(par) + 1
else:  # arms of all different lengths
    root, used, length = [], 1, 1
    while used + length <= n:
        root.append(path(length))
        used += length
        length += 1
    par = build(root)
    n = len(par) + 1
print(n)
if n > 1:
    print(*par)

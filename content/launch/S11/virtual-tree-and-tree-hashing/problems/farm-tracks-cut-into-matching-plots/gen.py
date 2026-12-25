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


def random_shape(s, kind):
    par = parents(s, kind)
    kids = [[] for _ in range(s)]
    for i, u in enumerate(par, 1):
        kids[u - 1].append(i)
    return kids


def stamp(shapes, order_kind):
    # plots are copies of the shapes, each hung by its gate under a junction of an earlier plot
    par, total = [], 0
    for index, kids in enumerate(shapes):
        ids = [0] * len(kids)
        hook = 0
        if index:
            hook = {"line": total, "star": 1}.get(order_kind) or rng.randint(1, total)
        todo = [(0, hook)]
        while todo:
            node, above = todo.pop(rng.randrange(len(todo)))
            total += 1
            ids[node] = total
            if total > 1:
                par.append(above)
            todo += [(c, total) for c in kids[node]]
    return par


n, kind, mode, s, hang = A[1], A[2], A[3], A[4], A[5]
if mode == "plain":
    par = parents(n, kind)
else:
    k = max(1, n // s)
    base = random_shape(s, kind)
    shapes = [base] * k
    if mode == "spoiled":
        other = random_shape(s, "random")
        shapes[rng.randrange(k)] = other
    elif mode == "look":
        # two shapes with the same number of junctions at every depth
        left = [[1, 2], [3, 4], [], [], []]
        right = [[1, 2], [3], [4], [], []]
        shapes = [left if i % 2 else right for i in range(n // 5)]
    elif mode == "sizes":
        shapes = [random_shape(s, "random") for _ in range(k)]
    par = stamp(shapes, hang)
n = len(par) + 1
print(n)
if n > 1:
    print(*par)

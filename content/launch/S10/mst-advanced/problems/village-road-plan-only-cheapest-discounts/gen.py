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


n, m, shape, mode, top = A[1], A[2], A[3], A[4], A[5]
up = parents(n, shape)
name = list(range(1, n + 1))
rng.shuffle(name)
tree = []
for i, p in enumerate(up):
    a, b = name[p - 1], name[i + 1]
    if rng.random() < 0.5:
        a, b = b, a
    if mode == "equal" or mode == "over":
        price = top
    else:
        price = rng.randint(1, top)
    tree.append((a, b, price))
rng.shuffle(tree)
extra = []
for _ in range(m - n + 1):
    if mode == "long" or mode == "over":
        a = name[rng.randrange(max(1, n // 50))]
        b = name[n - 1 - rng.randrange(max(1, n // 50))]
    else:
        a, b = rng.sample(name, 2)
    if a == b:
        a, b = name[0], name[-1]
    if mode == "equal":
        price = top
    elif mode == "over":
        price = 1
    elif mode == "long":
        price = rng.randint(1, max(1, top // 2))
    elif mode == "high":
        price = rng.randint(max(1, top - top // 4), top)
    else:
        price = rng.randint(1, top)
    extra.append((a, b, price))
print(n, m)
for a, b, price in tree + extra:
    print(a, b, price)

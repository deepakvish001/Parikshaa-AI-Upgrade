import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind, shape = A[1], A[2], A[3]
up = parents(n, shape) if n > 1 else []
label = [0] + perm(n)
if shape == "star" and kind == "hub":
    label = list(range(n + 1))
edges_ = [(label[i + 2], label[p], 0) for i, p in enumerate(up)]
if kind == "small":
    want = arr(n, 0, 3)
    fine = arr(n, 1, 12)
    cost = arr(n, 0, 15)
elif kind == "free":
    want = arr(n, 0, 4)
    fine = arr(n, 1, 9)
    cost = arr(n, 0, 1)
elif kind == "tight":
    want = arr(n, 1, 2)
    fine = arr(n, 8, 10)
    cost = arr(n, 0, 6)
elif kind == "uneven":
    want = arr(n, 0, 2)
    fine = [rng.choice([1, 100]) for _ in range(n)]
    cost = arr(n, 0, 60)
elif kind == "huge":
    want = arr(n, 90000, 100000)
    fine = arr(n, 9000, 10000)
    cost = arr(n, 9 * 10**8, 10**9)
elif kind == "cheap":
    want = arr(n, 0, 3)
    fine = arr(n, 5000, 10000)
    cost = arr(n, 0, 3000)
elif kind == "hub":
    want = [n // 2] + arr(n - 1, 0, 2)
    fine = [10000] + arr(n - 1, 1, 10000)
    cost = arr(n, 0, 10000)
else:
    want = arr(n, 0, 6)
    fine = arr(n, 1, 10000)
    cost = arr(n, 0, 20000)
print(n)
print(*want)
print(*fine)
for i, (a, b, _) in enumerate(edges_):
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b, cost[i])

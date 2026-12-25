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
top = 10**9
shape = "random"
k = 0
if kind == "tiny":
    f = [rng.randint(1, 8) for _ in range(n)]
    k = rng.randint(0, 2)
elif kind == "path":
    f = [rng.randint(1, 3 * n) for _ in range(n)]
    k = rng.randint(0, 2)
    shape = "path"
elif kind == "star":
    f = [rng.randint(1, 4 * n) for _ in range(n)]
    k = rng.randint(0, 3)
    shape = "star"
elif kind == "distinct":
    f = perm(n)
    k = 0
    shape = "binary"
elif kind == "near":
    f = [x * 10 for x in perm(n)]
    k = rng.choice([9, 10, 20])
    shape = rng.choice(["random", "binary", "deep"])
elif kind == "far":
    f = [rng.randint(1, top) for _ in range(n)]
    k = top // max(1, n)
    shape = rng.choice(["random", "binary", "deep"])
elif kind == "wide":
    f = [rng.choice([1, top]) if i == 0 else rng.randint(1, top) for i in range(n)]
    k = top
    shape = "deep"
elif kind == "none":
    f = [x * 3 for x in perm(n)]
    k = 2
    shape = rng.choice(["path", "binary", "random"])
elif kind == "increasing":
    f = list(range(1, n + 1))
    k = rng.choice([1, 2, n // 2])
    shape = "binary"
else:
    f = [rng.randint(1, n) for _ in range(n)]
    shape = kind
print(n, k)
print(*f)
if n > 1:
    print(*parents(n, shape))

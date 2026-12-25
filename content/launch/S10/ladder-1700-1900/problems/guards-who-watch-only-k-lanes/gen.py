import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, K, kind = A[1], A[2], A[3]
shape = "random"
if kind in ("path", "star", "binary", "deep"):
    shape = kind
    c = arr(n, 1, 20 if n <= 20 else 10**9)
elif kind == "random":
    c = arr(n, 1, 20)
elif kind == "equal":
    c = [rng.choice([1, 10**9])] * n
    shape = rng.choice(["random", "binary", "star"])
elif kind == "cheapgate":
    c = [1] + arr(n - 1, 5, 30)
    shape = "star"
elif kind == "costly":
    c = arr(n, 9 * 10**8, 10**9)
    shape = rng.choice(["random", "deep", "path"])
elif kind == "split":
    c = [rng.choice([1, 2, 50]) for _ in range(n)]
    shape = rng.choice(["random", "deep"])
else:  # hubs: a few junctions hold all the others
    c = arr(n, 1, 100)
    shape = None
print(n, K)
print(*c)
if n > 1:
    if shape is None:
        print(*[rng.randint(1, min(i - 1, 4)) for i in range(2, n + 1)])
    else:
        print(*parents(n, shape))

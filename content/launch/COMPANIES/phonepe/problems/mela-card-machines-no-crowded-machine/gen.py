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


kind, n = A[1], A[2]
shape = "random"
if kind in ("path", "star", "binary", "deep"):
    shape = kind
if kind == "zeros":
    vals = [rng.choice([0, 0, 1]) for _ in range(n)]
elif kind == "equal":
    vals = [5] * n
elif kind == "small":
    vals = [rng.randint(0, 4) for _ in range(n)]
elif kind == "huge":
    vals = [10**9] * n
    shape = "path"
elif kind == "bigstar":
    vals = [10**9] * n
    shape = "star"
else:
    vals = [rng.randint(0, 20 if n <= 20 else 10**9) for _ in range(n)]
print(n)
print(*vals)
if n > 1:
    print(*parents(n, shape))

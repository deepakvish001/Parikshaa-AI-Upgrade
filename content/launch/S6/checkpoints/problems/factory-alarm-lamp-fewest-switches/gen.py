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


mode = A[1]
if mode == 0:
    n = rng.randint(1, 11)
    shape = rng.choice(["random", "deep", "binary", "star"])
elif mode == 1:
    n = 100000
    shape = rng.choice(["random", "deep", "binary", "star"])
else:
    n = 100000
    shape = "path"
up = parents(n, shape) if n > 1 else []
fed = set(up)
kind = "".join(rng.choice("AO") if i + 1 in fed else rng.choice("01") for i in range(n))
print(n)
if n > 1:
    print(*up)
print(kind)

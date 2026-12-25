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


mode = A[1]
if mode == 0:
    n = rng.randint(1, 10)
    k = rng.randint(1, min(n, 5))
    kind = rng.choice(["random", "deep", "path", "binary", "star"])
elif mode == 1:
    n = 100000
    k = rng.choice([50, 5000, 50000])
    kind = rng.choice(["random", "deep", "binary"])
else:
    n = 100000
    k = 50000
    kind = "path"
print(n, k)
if n > 1:
    print(*parents(n, kind))
letters = perm(n)[:k]
if mode == 2:
    letters = list(range(n - k + 1, n + 1))
print(*letters)

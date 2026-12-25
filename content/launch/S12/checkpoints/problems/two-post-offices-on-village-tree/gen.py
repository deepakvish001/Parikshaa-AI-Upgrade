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


n, kind = A[1], A[2]
big = A[3]
if kind in ("random", "path", "star", "binary", "deep"):
    ps = parents(n, kind)
elif kind == "broom":
    ps = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "twin":
    half = n // 2
    ps = []
    for i in range(2, n + 1):
        ps.append(i - 1 if i <= half else (1 if i == half + 1 else i - 1))
elif kind == "arms":
    ps = [1 if i <= 4 else i - 3 for i in range(2, n + 1)]
w = [rng.randint(1, big) for _ in range(n)]
ls = [rng.randint(1, big) for _ in range(n - 1)]
if kind == "path" and big == 100 and A[0] % 2 == 1:
    w = [100] * n
    ls = [100] * (n - 1)
print(n)
print(*w)
for p, l in zip(ps, ls):
    print(p, l)

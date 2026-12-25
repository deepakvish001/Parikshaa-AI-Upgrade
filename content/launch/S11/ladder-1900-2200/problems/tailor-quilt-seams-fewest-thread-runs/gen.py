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
S = rng.randint(4, 12) if n <= 12 else 10**9
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "broom":
    par = [1] + [2] * (n - 2) if n > 1 else []
elif kind == "binary":
    par = parents(n, "binary")
elif kind == "hubs":
    par = [rng.randint(1, min(i - 1, 3)) for i in range(2, n + 1)]
else:
    par = parents(n, kind if kind in ("deep",) else "random")
w = [rng.randint(1, S) for _ in range(n - 1)]
if kind in ("small", "path", "deep"):
    w = [rng.randint(1, max(1, S // 3)) for _ in range(n - 1)]
elif kind == "halves":
    w = [max(1, rng.randint(S // 2 - 1, S // 2 + 1)) for _ in range(n - 1)]
    par = parents(n, "random") if n < 100 else [rng.randint(1, min(i - 1, 30)) for i in range(2, n + 1)]
elif kind == "broom" and n > 3:
    S = 10**9
    low = (n - 2) // 2
    w = [1] + [1] * low + [S - 1] * (n - 2 - low)
elif kind == "unit":
    w = [1] * (n - 1)
    S = max(1, S // 10**7) if n > 12 else rng.randint(1, 4)
print(n, S)
for u, x in zip(par, w):
    print(u, x)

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


n, shape, rich, wide = A[1], A[2], A[3], A[4]


def tree():
    if shape == "legs":
        # a line with long side branches
        r = max(1, int(n ** 0.5))
        out = []
        for i in range(2, n + 1):
            if i <= r:
                out.append(i - 1)
            elif i <= 2 * r:
                out.append(i - r)
            else:
                out.append(i - r)
        return out
    if shape == "broom":
        half = max(1, n // 2)
        return [i - 1 if i <= half else rng.randint(max(1, half - 3), half) for i in range(2, n + 1)]
    if shape == "twins":
        # two lines of the same length from the top
        return [max(1, i - 2) for i in range(2, n + 1)]
    return parents(n, shape)


up = [0, 0] + tree()
depth = [0] * (n + 1)
for i in range(2, n + 1):
    depth[i] = depth[up[i]] + 1
if rich == "equal":
    coal = [7] * n
elif rich == "small":
    coal = arr(n, 1, 4)
elif rich == "deeper":
    coal = [min(10**5, 1 + depth[i] + rng.randint(0, 2)) for i in range(1, n + 1)]
elif rich == "higher":
    top = max(depth)
    coal = [2 * (top - depth[i]) + rng.randint(1, 3) for i in range(1, n + 1)]
elif rich == "max":
    coal = [10**5 - rng.randint(0, 3) for _ in range(n)]
else:
    coal = arr(n, 1, 10**5)
if wide == "none":
    dust = [0] * n
elif wide == "one":
    dust = arr(n, 0, 1)
elif wide == "few":
    dust = arr(n, 0, min(n, 4))
elif wide == "all":
    dust = [n] * n
elif wide == "edge":
    # the dust ends close to the deepest chamber
    top = max(depth)
    dust = [min(n, max(0, top - depth[i] + rng.randint(-2, 1))) for i in range(1, n + 1)]
elif wide == "root":
    dust = [n if rng.random() < 0.3 else rng.randint(0, min(n, 2)) for _ in range(n)]
else:
    dust = arr(n, 0, n)
print(n)
if n > 1:
    print(*up[2:])
print(*coal)
print(*dust)

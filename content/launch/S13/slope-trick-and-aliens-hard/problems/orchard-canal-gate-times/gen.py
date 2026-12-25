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


n, top, wide, kind, tree = A[1], A[2], A[3], A[4], A[5]
if tree == "comb":
    up = [i // 2 * 2 - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif tree == "brush":
    up = [i - 1 if i <= n // 2 else rng.randint(1, n // 2 + 1) for i in range(2, n + 1)]
    up = [min(p, i + 1) for i, p in enumerate(up)]
else:
    up = parents(n, tree)
low = [rng.randint(0, wide) for _ in up]
high = [rng.randint(x, wide) for x in low]
wish = arr(n, 0, top)
if kind == "exact":
    high = low[:]
elif kind == "zero":
    low = [0] * len(up)
    high = [0] * len(up)
elif kind == "late":
    low = [0] * len(up)
elif kind == "ends":
    wish = [rng.choice([0, top]) for _ in range(n)]
elif kind == "fit":
    wish = [0]
    for p, a, b in zip(up, low, high):
        wish.append(min(top, wish[p - 1] + rng.randint(a, b)))
elif kind == "rise":
    wish.sort()
elif kind == "fall":
    wish.sort(reverse=True)
print(n)
print(*wish)
for row in zip(up, low, high):
    print(*row)

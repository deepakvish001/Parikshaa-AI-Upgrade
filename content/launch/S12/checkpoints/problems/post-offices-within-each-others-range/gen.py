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


n, shape, mode = A[1], A[2], A[3]
label = perm(n)
up = parents(n, shape) if n > 1 else []
roads = []
for i, p in enumerate(up):
    w = rng.randint(1, 5)
    if mode in ("huge", "long"):
        w = rng.randint(999000, 1000000)
    if mode == "unit":
        w = 1
    roads.append((label[i + 1], label[p - 1], w))
rng.shuffle(roads)
if mode == "small":
    reach = arr(n, 0, 15)
elif mode == "unit":
    reach = [rng.choice([0, 1, 2, 3]) for _ in range(n)]
elif mode == "huge":
    reach = [3 * 10**10] * n
elif mode == "long":
    reach = [rng.randint(0, 3 * 10**10) for _ in range(n)]
else:
    reach = [rng.choice([rng.randint(0, 4), rng.randint(0, 60)]) for _ in range(n)]
print(n)
print(*reach)
for u, v, w in roads:
    print(u, v, w)

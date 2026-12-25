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


n, m, kind, vk = A[1], A[2], A[3], A[4]
pairs = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
label = perm(n)
if kind == "path":
    ropes = [(i, i + 1) for i in range(1, n)][:m]
elif kind == "cycle":
    ropes = [(i, i % n + 1) for i in range(1, n + 1)][:m]
elif kind == "star":
    ropes = [(1, i) for i in range(2, n + 1)][:m]
elif kind == "tree":
    ropes = [(p, i + 2) for i, p in enumerate(parents(n, "random"))][:m]
elif kind == "chains":
    ropes = [(i, i + 1) for i in range(1, n) if i % 4 != 0][:m]
elif kind == "grid":
    cells = [(r * 3 + c + 1, r, c) for r in range(n // 3) for c in range(3)]
    ropes = [(a, b) for a, r, c in cells for b, r2, c2 in cells if a < b and abs(r - r2) + abs(c - c2) == 1][:m]
elif kind == "dense":
    k = 2
    while k * (k - 1) // 2 < m and k < n:
        k += 1
    some = [(i, j) for i in range(1, k + 1) for j in range(i + 1, k + 1)]
    ropes = rng.sample(some, min(m, len(some)))
else:
    ropes = rng.sample(pairs, min(m, len(pairs)))
ropes = [(label[u - 1], label[v - 1]) for u, v in ropes]
rng.shuffle(ropes)
if vk == "one":
    value = [1] * n
elif vk == "max":
    value = [10**9] * n
elif vk == "skew":
    value = [rng.choice([1, 1, 2, 10**9]) for _ in range(n)]
elif vk == "big":
    value = arr(n, 1, 10**9)
else:
    value = arr(n, 1, 9)
print(n, len(ropes))
print(*value)
for u, v in ropes:
    print(u, v)

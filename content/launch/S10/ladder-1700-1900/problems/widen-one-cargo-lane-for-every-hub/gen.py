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


n, kind = A[1], A[2]
print(n)
if kind == "tight":
    a = arr(n, 1, 9)
    low, high = 1, 6
elif kind == "roomy":
    a = arr(n, 0, 3)
    low, high = 3, 40
elif kind == "huge":
    a = [10**6] * n
    low, high = 10**9 - 5, 10**9
elif kind == "narrow":
    a = arr(n, 9 * 10**5, 10**6)
    low, high = 1, 5
elif kind == "mixed":
    a = arr(n, 0, 1000)
    low, high = 1, 3000
else:  # one heavy airport behind a slowly widening road
    a = [rng.randint(0, 2) for _ in range(n)]
    a[-1] = 10**6
    low, high = 1000, 2 * 10**6
print(*a)
shape = rng.choice(["random", "deep", "binary"]) if kind != "huge" else "star"
if A[0] % 7 == 0:
    shape = "path"
if A[0] % 11 == 0:
    shape = "star"
up = parents(n, shape)
name = perm(n)
rows = []
for i in range(2, n + 1):
    u, v = name[i - 1], name[up[i - 2] - 1]
    if rng.random() < 0.5:
        u, v = v, u
    rows.append((u, v, rng.randint(low, high)))
rng.shuffle(rows)
for row in rows:
    print(*row)

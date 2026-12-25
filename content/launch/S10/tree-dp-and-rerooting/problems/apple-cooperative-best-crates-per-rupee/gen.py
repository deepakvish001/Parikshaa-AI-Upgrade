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


n, shape, mode = A[1], A[2], A[3]
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "comb":
    up = [i - 1 if i <= (n + 1) // 2 else i - (n + 1) // 2 for i in range(2, n + 1)]
else:
    up = parents(n, shape)
fee = rng.randint(1, 20)
crates = arr(n, 0, 12)
staff = arr(n, 1, 5)
road = arr(max(0, n - 1), 1, 5)
if mode == "bigfee":
    fee = 1000000
    crates = arr(n, 900, 1000)
    staff = arr(n, 1, 100)
    road = arr(max(0, n - 1), 1, 100)
elif mode == "zero":
    crates = [0] * n
elif mode == "rich":
    fee = 1000000
    crates = [1000] * n
    staff = [1] * n
    road = [1] * max(0, n - 1)
elif mode == "far":
    fee = rng.randint(2000, 9000)
    crates = [0] * n
    for i in range(n):
        if rng.random() < 0.02 or i == n - 1 or i == n // 2:
            crates[i] = 1000
    staff = [1] * n
    road = [1] * max(0, n - 1)
elif mode == "mid":
    fee = rng.randint(500, 50000)
    crates = arr(n, 0, 1000)
    staff = arr(n, 1, 100)
    road = arr(max(0, n - 1), 1, 100)
elif mode == "poorroot":
    fee = rng.randint(1, 30)
    crates = arr(n, 0, 20)
    for i in range(min(n, 3)):
        crates[i] = 0
        staff[i] = 100
print(n, fee)
print(*crates)
print(*staff)
if n > 1:
    print(*up)
    print(*road)

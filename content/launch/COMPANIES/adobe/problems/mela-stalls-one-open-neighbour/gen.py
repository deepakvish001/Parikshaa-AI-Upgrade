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


n, shape, mode = A[1], A[2], A[3]
if shape == "double":
    up = [1] + [1 if i % 2 else 2 for i in range(3, n + 1)] if n > 1 else []
elif shape == "cater":
    spine = max(1, n // 3)
    up = [i - 1 if i <= spine else rng.randint(1, spine) for i in range(2, n + 1)]
else:
    up = parents(n, shape) if n > 1 else []
lab = list(range(1, n + 1))
rng.shuffle(lab)
if mode == "big":
    w = [10**6] * n
    cost = lambda: 0
elif mode == "bigpay":
    w = [rng.randint(900000, 10**6) for _ in range(n)]
    cost = lambda: rng.randint(0, 100)
elif mode == "equal":
    w = [5] * n
    cost = lambda: rng.choice([0, 3, 5, 6])
elif mode == "zero":
    w = [rng.choice([0, 0, 4]) for _ in range(n)]
    cost = lambda: rng.choice([0, 1, 4])
elif mode == "huge":
    w = [rng.randint(0, 9) for _ in range(n)]
    cost = lambda: 2 * 10**6
elif mode == "free":
    w = [rng.randint(1, 30) for _ in range(n)]
    cost = lambda: 0
else:
    w = [rng.randint(0, 20) for _ in range(n)]
    cost = lambda: rng.randint(0, 12)
print(n)
print(*w)
lines = []
for i, p in enumerate(up, 2):
    a, b = lab[p - 1], lab[i - 1]
    if rng.random() < 0.5:
        a, b = b, a
    lines.append(f"{a} {b} {cost()}")
rng.shuffle(lines)
for s in lines:
    print(s)

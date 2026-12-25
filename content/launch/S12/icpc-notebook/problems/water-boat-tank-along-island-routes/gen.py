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


n, q, kind = A[1], A[2], A[3]
shape, mode = kind.split("_")
C = 10**9 if mode == "big" else rng.randint(1, 20)
top = C if mode != "big" else 10**9
def value():
    if mode == "up":
        return rng.randint(0, top // 3 + 1)
    if mode == "edge":
        return rng.choice([-C, C, 0, 1, -1])
    if mode == "big":
        return rng.choice([rng.randint(-10**9, 10**9), 10**9, -10**9, rng.randint(-1000, 1000)])
    return rng.randint(-top, top)
print(n, q, C)
print(*[value() for _ in range(n)])
if shape == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
else:
    up = parents(n, shape) if n > 1 else []
for i, p in enumerate(up):
    print(p, i + 2) if rng.random() < 0.5 else print(i + 2, p)
for t in range(q):
    if t + 1 < q and rng.random() < 0.3:
        print(2, rng.randint(1, n), value())
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if shape == "path" and n > 100:
            u, v = rng.randint(1, 50), rng.randint(n - 50, n)
            if rng.random() < 0.5:
                u, v = v, u
        print(1, u, v, rng.choice([0, C, rng.randint(0, C)]))

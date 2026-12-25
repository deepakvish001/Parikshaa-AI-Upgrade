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


def tree(n, kind):
    if kind in ("random", "path", "star", "binary", "deep"):
        return parents(n, kind)
    half = max(1, n // 2)
    if kind == "comb":
        return [v - 1 if v <= half else min(half, v - half) for v in range(2, n + 1)]
    if kind == "broom":
        return [v - 1 if v <= half else half for v in range(2, n + 1)]
    if kind == "arms":
        return [1 if v <= 3 else v - 2 for v in range(2, n + 1)]
    bush = []
    for v in range(2, n + 1):
        bush.append(v // 2 if v < 64 else (v - 1 if rng.random() < 0.97 else rng.randint(32, 63)))
    return bush


def pick(n, far):
    if far and n > 10:
        return rng.randint(n - n // 10, n)
    return rng.randint(1, n)


n, q, kind, style = A[1], A[2], A[3], A[4]
up = [0, 0] + tree(n, kind)
far = kind in ("path", "arms", "comb", "broom", "bush", "deep")


def gate():
    if style == "small":
        low = rng.randint(0, 9)
        return rng.randint(-5, 5), low, rng.randint(low, 9)
    if style == "big":
        return rng.choice([-1, 1]) * rng.randint(900000, 1000000), 0, 10**6
    if style == "wide":
        return rng.randint(-30, 30), rng.randint(0, 100), rng.randint(900000, 1000000)
    if rng.random() < 0.003:
        low = rng.randint(0, 10**6)
        return rng.randint(-1000, 1000), low, rng.randint(low, 10**6)
    return rng.randint(-40, 45), 0 if rng.random() < 0.7 else rng.randint(0, 50), 10**6 - rng.randint(0, 50)


top = 9 if style == "small" else 10**6
print(n, q)
print(*up[2:])
for _ in range(n):
    print(*gate())
for k in range(q):
    if k < q - 1 and rng.random() < 0.25:
        print(1, rng.randint(1, n), *gate())
        continue
    u, v = pick(n, far), pick(n, rng.random() < 0.5 and far)
    if rng.random() < 0.5:
        u, v = v, u
    print(2, u, v, rng.choice([0, top, rng.randint(0, top), rng.randint(0, top)]))

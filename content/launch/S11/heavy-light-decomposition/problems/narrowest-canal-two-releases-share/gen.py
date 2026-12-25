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


n, q, kind, top = A[1], A[2], A[3], A[4]
up = [0, 0] + tree(n, kind)
far = kind in ("path", "arms", "comb", "broom", "bush", "deep")
print(n, q)
print(*up[2:])
print(*[rng.randint(max(1, top - top // 2), top) for _ in range(n - 1)])
for k in range(q):
    if k < q - 1 and rng.random() < 0.2:
        low = 1 if rng.random() < 0.5 else max(1, top - top // 2)
        print(1, rng.randint(2, n), rng.randint(low, top))
        continue
    a, b = pick(n, far), pick(n, False)
    roll = rng.random()
    if roll < 0.35:
        c, d = pick(n, far), pick(n, False)
    elif roll < 0.55:
        c, d = a, b
        for _ in range(rng.randint(0, 3)):
            c = up[c] or c
            d = up[d] or d
        if rng.random() < 0.5:
            c, d = d, c
    elif roll < 0.7:
        c, d = b, pick(n, far)
    elif roll < 0.85:
        c, d = pick(n, far), pick(n, far)
    else:
        c = a
        for _ in range(rng.randint(1, 4)):
            c = up[c] or c
        d = pick(n, far)
    if rng.random() < 0.5:
        a, b = b, a
    print(2, a, b, c, d)

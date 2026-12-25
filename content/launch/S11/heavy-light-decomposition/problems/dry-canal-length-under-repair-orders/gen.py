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


n, q, kind, top, style = A[1], A[2], A[3], A[4], A[5]
up = [0, 0] + tree(n, kind)
far = kind in ("path", "arms", "comb", "broom", "bush", "deep")
print(n, q)
print(*up[2:])
print(*[rng.randint(max(1, top - top // 4), top) for _ in range(n - 1)])
alive = []
given = 0
for k in range(q):
    lift = 0.45 if style == "mix" else 0.15 if style == "grow" else (0.0 if k < 2 * q // 3 else 1.0)
    if alive and rng.random() < lift:
        how = rng.random()
        i = 0 if how < 0.3 else (len(alive) - 1 if how < 0.5 else rng.randrange(len(alive)))
        print(2, alive.pop(i))
        continue
    if alive and rng.random() < 0.1:
        a, b = rng.randint(1, n), rng.randint(1, n)
        b = a
    elif far and rng.random() < 0.7:
        a, b = pick(n, True), pick(n, False)
    else:
        a = pick(n, False)
        b = a
        for _ in range(rng.randint(1, 5)):
            b = up[b] or b
        if rng.random() < 0.3:
            b = pick(n, False)
    given += 1
    alive.append(given)
    print(1, a, b)

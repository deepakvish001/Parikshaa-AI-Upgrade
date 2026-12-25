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
if style == "small":
    deep = [rng.randint(1, 4) for _ in range(n - 1)]
elif style == "rare":
    gaps = max(1, n // 60)
    deep = [rng.randint(1, 10) if rng.randrange(gaps) == 0 else rng.randint(100, 100000) for _ in range(n - 1)]
elif style == "same":
    deep = [50] * (n - 1)
else:
    deep = [rng.randint(1, 100000) for _ in range(n - 1)]
print(n, q)
print(*up[2:])
print(*deep)
for _ in range(q):
    u, v = pick(n, far), pick(n, rng.random() < 0.5 and far)
    if rng.random() < 0.5:
        u, v = v, u
    if style == "small":
        d = rng.randint(1, 5)
    elif style == "rare":
        d = rng.choice([1, 5, 11, 11, 100, 101, rng.randint(1, 1000)])
    elif style == "same":
        d = rng.choice([50, 50, 49, 51, 1])
    else:
        d = rng.choice(deep) if rng.random() < 0.5 else rng.randint(1, 3000 if far else 100000)
    print(u, v, d)

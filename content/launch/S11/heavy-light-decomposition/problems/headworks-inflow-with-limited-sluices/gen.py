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
top = 9 if style == "small" else 10**6
huge = 10**11


def spring():
    if style == "small":
        return rng.randint(0, 4)
    if style == "full":
        return rng.choice([10**6, 999999, 10**6])
    return rng.randint(0, top)


def cap():
    if style == "small":
        return rng.choice([0, rng.randint(1, 9), rng.randint(5, 40), 100])
    if style in ("open", "full"):
        return huge
    if rng.random() < 0.004:
        return rng.randint(0, 5 * 10**6)
    return huge - rng.randint(0, 9)


print(n, q)
print(*up[2:])
print(*[spring() for _ in range(n)])
print(*[cap() for _ in range(n)])
for k in range(q):
    v = pick(n, far and rng.random() < 0.8)
    roll = rng.random()
    if k < q - 1 and roll < 0.45:
        print(1, v, spring())
    elif k < q - 1 and roll < 0.6:
        if style in ("open", "full"):
            print(2, v, huge - rng.randint(0, 9))
        else:
            print(2, v, cap() if rng.random() < 0.6 or style == "small" else rng.randint(0, 10**7))
    else:
        print(3, rng.choice([1, 1, v, rng.randint(1, n)]))

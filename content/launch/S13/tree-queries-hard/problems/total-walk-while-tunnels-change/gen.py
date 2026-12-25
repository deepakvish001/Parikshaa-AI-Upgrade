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


def tree(n, kind):
    # parent of cave 2..n, always a smaller number
    if kind == "arms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    if kind == "comb":
        half = (n + 1) // 2
        return [i - 1 if i <= half else i - half for i in range(2, n + 1)]
    if kind == "bush":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    return parents(n, kind)


def low(n):
    # a cave with a large number: deep in the long kinds of mine
    return n - rng.randint(0, min(n - 1, 3))

n, q, kind, mode, big, wide = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, q)
print(*tree(n, kind))
print(*(arr(n - 1, wide, wide) if mode == "max" else arr(n - 1, 1, wide)))
here = {}
for i in range(q):
    r = rng.random()
    v = low(n) if mode in ("deep", "max") and rng.random() < 0.8 else rng.randint(1, n)
    if i == q - 1 or r < (0.75 if mode == "talks" else 0.34):
        print(3, 1 if mode == "max" and r < 0.1 else v)
    elif r < (0.8 if mode == "talks" else 0.45 if mode in ("walk", "max") else 0.66 if mode != "dig" else 0.9):
        v = rng.randint(2, n) if mode != "deep" else max(2, v)
        print(2, v, wide if mode == "max" else rng.randint(1, wide))
    elif here and rng.random() < 0.4 and mode != "max":
        v = rng.choice(list(here)[-50:])
        x = here[v] if rng.random() < 0.5 else rng.randint(1, here[v])
        here[v] -= x
        if here[v] == 0:
            del here[v]
        print(1, v, -x)
    else:
        x = big if mode == "max" else rng.randint(1, big)
        x = min(x, 1000)
        here[v] = here.get(v, 0) + x
        if here[v] > 1000 and mode != "max":
            x -= here[v] - 1000
            here[v] = 1000
        if x <= 0:
            print(3, v)
        else:
            print(1, v, x)

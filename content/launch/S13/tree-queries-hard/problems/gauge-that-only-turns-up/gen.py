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

n, q, kind, mode, big = A[1], A[2], A[3], A[4], A[5]
print(n, q)
print(*tree(n, kind))
if mode in ("rise", "full"):
    level = sorted(arr(n, 0, big))
elif mode == "fall":
    level = sorted(arr(n, 0, big), reverse=True)
elif mode == "steps":
    level = [min(big, i // 3) for i in range(n)]
else:
    level = arr(n, 0, big)
print(*level)
for i in range(q):
    if mode == "full" and rng.random() < 0.9:
        print(2, *rng.choice([(1, low(n)), (low(n), 1), (2, low(n))]), rng.randint(0, 9))
    elif i < q - 1 and rng.random() < (0.7 if mode == "swap" else 0.35):
        v = rng.randint(1, n)
        if mode in ("rise", "fall", "steps"):
            print(1, v, max(0, min(big, level[v - 1] + rng.randint(-2, 2))))
        elif mode == "swap" and rng.random() < 0.3:
            print(1, rng.randint(1, min(n, 5)), rng.choice([0, big]))
        else:
            print(1, v, rng.randint(0, big))
    else:
        if mode in ("rise", "fall", "steps", "far"):
            u, v = low(n), rng.choice([1, 2, low(n), rng.randint(1, n)])
        else:
            u, v = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < (0.25 if mode == "fall" else 0.75 if mode == "rise" else 0.5):
            u, v = v, u
        h = 0 if rng.random() < 0.4 else rng.randint(0, big) if mode != "rise" else rng.randint(0, big // 9)
        print(2, u, v, h)

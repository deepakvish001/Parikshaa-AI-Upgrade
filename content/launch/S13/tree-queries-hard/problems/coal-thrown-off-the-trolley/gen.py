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


def ends():
    if mode == "far":
        u, v = low(n), rng.choice([1, 2, low(n), low(n)])
    elif mode == "full":
        u, v = low(n), rng.randint(1, 2)
    elif mode == "near":
        u = rng.randint(1, n)
        v = max(1, min(n, u + rng.randint(-3, 3)))
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    return (u, v) if rng.random() < 0.5 else (v, u)


for i in range(q):
    if i < q - 1 and rng.random() < (0.3 if mode == "ask" else 0.55):
        u, v = ends()
        if rng.random() < (0.9 if mode == "full" else 0.2):
            v = u
        a = 0 if rng.random() < 0.25 else rng.randint(0, big)
        c = rng.randint(0, big * rng.choice([1, 2, 5]))
        if mode == "huge":
            a, c = rng.randint(big - 5, big), big
        print(1, u, v, a, min(c, 10**9))
    else:
        u, v = ends()
        print(2, u, v, rng.randint(0, big))

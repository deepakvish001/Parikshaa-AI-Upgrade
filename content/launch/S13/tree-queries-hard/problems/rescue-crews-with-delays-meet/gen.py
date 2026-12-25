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


def delay():
    if mode == "late":
        return big if rng.random() < 0.15 else rng.randint(0, 3)
    if mode == "max":
        return big - rng.randint(0, 5)
    return rng.randint(0, big)


print(*[delay() for _ in range(n)])
for i in range(q):
    if i < q - 1 and rng.random() < (0.75 if mode == "swap" else 0.45):
        print(1, low(n) if mode == "swap" and rng.random() < 0.5 else rng.randint(1, n), delay())
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
        if mode == "wide":
            l, r = rng.randint(1, 1 + n // 9), n - rng.randint(0, n // 9)
        elif mode == "tight":
            r = max(1, min(n, l + rng.randint(-4, 4)))
        print(2, min(l, r), max(l, r))

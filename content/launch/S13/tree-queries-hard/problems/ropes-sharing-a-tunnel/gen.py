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


n, q, kind, mode = A[1], A[2], A[3], A[4]
print(n, q)
print(*tree(n, kind))
few = [rng.randint(1, n) for _ in range(5)]


def ends():
    if mode == "few":
        return rng.choice(few), rng.choice(few)
    if mode == "far":
        return rng.choice([(low(n), low(n)), (low(n), rng.randint(1, n)), (1, low(n))])
    if mode == "leaf":
        return n - rng.randint(0, n // 3), n - rng.randint(0, n // 3)
    if mode == "near":
        u = rng.randint(1, n)
        return u, min(n, u + rng.randint(0, 3))
    if mode == "pairs":
        u = rng.randint(1, max(1, n // 2))
        return u, n + 1 - u
    return rng.randint(1, n), rng.randint(1, n)


laid = []
for i in range(1, q + 1):
    r = rng.random()
    if i == q or r < (0.75 if mode == "ask" and i > q // 3 else 0.4):
        u, v = ends()
        if rng.random() < 0.5:
            u, v = v, u
        print(3, u, v)
    elif laid and r < (0.65 if mode == "few" else 0.5):
        k = rng.randrange(len(laid))
        laid[k], laid[-1] = laid[-1], laid[k]
        print(2, laid.pop())
    else:
        u, v = ends()
        if rng.random() < 0.5:
            u, v = v, u
        laid.append(i)
        print(1, u, v)

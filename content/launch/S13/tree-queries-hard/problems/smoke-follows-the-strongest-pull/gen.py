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
up = tree(n, kind)
print(n, q)
print(*up)
if mode == "ties":
    print(*[0] * n)
elif mode == "line":
    # the caves with a smaller number pull more, so the smoke runs far
    print(*[max(-10**9, big * 3 - i // 400) if i < n // 2 else -big for i in range(n)])
elif mode == "huge":
    print(*[rng.choice([-10**9, 10**9, 10**9 - 1]) for _ in range(n)])
else:
    print(*arr(n, -big, big))


def change():
    if mode == "ties":
        return rng.choice([-1, 0, 1])
    if mode == "huge":
        return rng.choice([-10**5, 10**5])
    if mode == "down":
        return -rng.randint(0, big)
    return rng.randint(-big, big)


held = []
for i in range(q):
    r = rng.random()
    if i == q - 1 or r < (0.6 if mode == "ask" else 0.4):
        print(3, rng.choice([1, rng.randint(1, n), rng.randint(1, max(1, n // 8))]))
    elif r < 0.8 or mode in ("line", "back"):
        if mode == "back" and held and rng.random() < 0.5:
            u, v, x = held.pop()
            print(1, u, v, -x)
            continue
        far = mode in ("line", "far", "back")
        u = low(n) if far else rng.randint(1, n)
        v = rng.choice([1, low(n), rng.randint(1, n)]) if far else rng.randint(1, n)
        if rng.random() < 0.15:
            v = u
        x = rng.choice([1, 2]) if mode == "line" else change()
        held.append((u, v, x))
        print(1, u, v, x)
    else:
        print(2, rng.randint(1, n), change())

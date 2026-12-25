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
up = [0, 0] + tree(n, kind)
print(n, q)
print(*up[2:])
few = [rng.randint(1, n) for _ in range(5)]


def ends():
    if mode == "few":
        return rng.choice(few), rng.choice(few)
    if mode in ("far", "whole"):
        return rng.choice([(low(n), low(n)), (low(n), rng.randint(1, n)), (1, low(n))])
    if mode == "leaf":
        return n - rng.randint(0, n // 3), n - rng.randint(0, n // 3)
    if mode in ("near", "ask"):
        # one or two tunnels
        u = rng.randint(1, n)
        v = max(1, up[u])
        return u, rng.choice([v, max(1, up[v])])
    return rng.randint(1, n), rng.randint(1, n)


share = {"ask": 0.85, "whole": 0.34}.get(mode, 0.4)
turn = 1
fallen = []  # in a large mine of kind ask: at most two routes are blocked, so the parts stay large
for i in range(1, q + 1):
    if i == q or rng.random() < share:
        print(3, rng.choice(few) if mode == "few" else rng.randint(1, n))
        continue
    if mode == "ask" and n > 100 and len(fallen) == 2:
        print(2, *fallen.pop(0))
        continue
    u, v = ends()
    if rng.random() < 0.5:
        u, v = v, u
    if mode == "whole":
        turn = 3 - turn
    else:
        turn = 1 if rng.random() < (0.3 if mode == "ask" else 0.5) else 2
    if mode == "ask" and n > 100:
        turn = 1
        fallen.append((u, v))
    print(turn, u, v)

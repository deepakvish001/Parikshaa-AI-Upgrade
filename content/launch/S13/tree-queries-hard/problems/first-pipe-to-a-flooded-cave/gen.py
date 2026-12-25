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


n, q, kind, mode, big, reach = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, q)
print(*tree(n, kind))
crews, wet = [], []
has, flooded = [False] * (n + 1), [False] * (n + 1)
few = [rng.randint(1, n) for _ in range(6)]


def cave(side):
    if mode == "few":
        return rng.choice(few)
    if mode == "ends":  # crews at one end of the mine, water at the other
        return rng.randint(1, max(1, n // 5)) if side else low(n) if rng.random() < 0.3 else n - rng.randint(0, n // 5)
    return rng.randint(1, n)


def drop(pool):
    k = rng.randrange(len(pool)) if mode != "stack" else -1
    pool[k], pool[-1] = pool[-1], pool[k]
    return pool.pop()


for i in range(q):
    r = rng.random()
    if mode == "blink":  # water comes and goes far apart, so the nearest water changes for almost every cave
        r = 0.9 if i > min(n, q) // 5 else 0.1
        if wet and r == 0.9:
            v = drop(wet) if len(wet) > 1 or rng.random() < 0.3 else 0
            if v:
                flooded[v] = False
                print(4, v)
                continue
    grow = 0.95 if mode in ("grow", "stack") and i < q // 2 else 0.05 if mode == "stack" else 0.55
    if r < (0.5 if mode != "water" else 0.1):
        v = cave(True)
        if (rng.random() < grow and not has[v]) or not crews:
            while has[v]:
                v = rng.randint(1, n)
            has[v] = True
            crews.append(v)
            a = rng.randint(0, big) if mode != "stack" else max(0, big - i)
            print(1, v, a, rng.randint(0, min(n, reach)) if rng.random() < 0.7 else min(n, reach))
        else:
            v = drop(crews)
            has[v] = False
            print(2, v)
    else:
        v = cave(False)
        if (rng.random() < (1 if mode == "blink" else 0.55 if mode != "rare" else 0.3) and not flooded[v]) or not wet:
            while flooded[v]:
                v = rng.randint(1, n)
            flooded[v] = True
            wet.append(v)
            print(3, v)
        else:
            v = drop(wet)
            flooded[v] = False
            print(4, v)

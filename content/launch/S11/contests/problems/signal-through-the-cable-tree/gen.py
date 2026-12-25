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


n, q, C, kind, mode = A[1], A[2], A[3], A[4], A[5]
print(n, q, C)
par = parents(n, kind)
print(*par)


def effect():
    if mode == "tiny":
        return rng.randint(-3, 3)
    if mode == "calm":
        return rng.choice([-1, 0, 0, 1])
    if mode == "huge":
        return rng.randint(-10**9, 10**9)
    if mode == "boost":
        return rng.randint(C // 2, 10**9) if rng.random() < 0.5 else -rng.randint(0, max(1, C // n))
    if mode == "swing":
        return rng.choice([-1, 1]) * rng.randint(0, 2000)
    return rng.randint(-max(1, C // 3), max(1, C // 3))


w = [effect() for _ in range(n - 1)]
if mode == "swing":
    w = [(5000 if i % 2 else -5000) + rng.randint(-3, 3) for i in range(n - 1)]
print(*w)
for _ in range(q):
    if rng.random() < (0.25 if mode != "calm" else 0.1):
        print(1, rng.randint(2, n), effect())
    else:
        if kind == "path" and rng.random() < 0.8:
            u, v = rng.randint(1, 5 if n > 10 else 1), rng.randint(max(1, n - 4), n)
            if rng.random() < 0.5:
                u, v = v, u
        else:
            u, v = rng.randint(1, n), rng.randint(1, n)
        s = rng.choice([0, C, C, rng.randint(0, C), rng.randint(C // 2, C)])
        print(2, u, v, s)

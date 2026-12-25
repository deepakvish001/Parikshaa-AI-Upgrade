import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


n, kind, style = A[1], A[2], A[3]
count = n if n > 100 else rng.randint(3, 14)
if kind == "line":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "comb":
    half = (n + 1) // 2
    up = [i - 1 if i <= half else i - half for i in range(2, n + 1)]
else:
    up = parents(n, kind)
name = perm(n)
links = [(name[p - 1], name[i + 1]) for i, p in enumerate(up)]
rng.shuffle(links)
big = n > 100
V = 10**6 if big else 6
C = 10**8 if big else 20


def value():
    if style == "gain":
        return rng.randint(V // 2, V)
    if style == "drain":
        return -rng.randint(0, V)
    if style == "gentle":
        return rng.randint(-200, 1000) if big else rng.randint(-2, 5)
    if style == "wave":
        return rng.choice([V, -V])
    if style == "tiny":
        return rng.choice([-1, 0, 1])
    return rng.randint(-V, V)


a = [value() for _ in range(n)]
ends = [name[0], name[-1], name[n // 2], name[(n + 1) // 2 - 1]]
print(n, count)
print(*a)
for u, v in links:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
updates = 0.0 if style == "gain" else 0.35
for i in range(count):
    if i + 1 < count and rng.random() < updates:
        print(1, rng.randint(1, n), value())
        continue
    u, v = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < (0.9 if big else 0.4):
        u, v = rng.choice(ends[:2]), rng.choice(ends[1:])
        if rng.random() < 0.5:
            u, v = v, u
    if big:
        if style == "gentle":
            c = rng.choice([C, rng.randint(200, 5000), 10**5])
        elif style == "wave":
            c = rng.choice([2 * V, 3 * V, 10 * V, C])
        elif style == "gain":
            c = C
        else:
            c = rng.choice([C, rng.randint(0, C), rng.randint(0, 2 * V)])
    else:
        c = rng.choice([0, rng.randint(0, 6), rng.randint(0, C), C])
    s = rng.choice([0, c, rng.randint(0, c)])
    print(2, u, v, c, s)

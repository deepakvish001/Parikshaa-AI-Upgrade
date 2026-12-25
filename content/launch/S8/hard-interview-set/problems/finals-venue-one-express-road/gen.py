import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


# Args: seed n kind mode. kind: random, path, star, binary, deep, lure (three clusters;
# the busiest road is fast and a less busy one is slow), lopsided (a long line of empty
# towns with nearly all teams at one end). mode: big, sparse or small team counts.
n, kind, mode = A[1], A[2], A[3]
if kind in ("lure", "lopsided"):
    label = perm(n)
    roads = []
    if kind == "lure":
        teams = [0] * n
        a, b, c = 0, 1, 2
        roads = [(a, b, rng.randint(8, 12)), (a, c, 1000)]
        for i in range(3, n):
            hub = (a, a, b, b, b, c)[i % 6]
            roads.append((hub, i, rng.randint(1, 3)))
            teams[i] = rng.randint(900, 1000) if hub != c else rng.randint(400, 500)
    else:
        cut = n * 2 // 3
        roads = [(i - 1, i, rng.randint(900, 1000)) for i in range(1, cut)]
        roads += [(cut - 1, i, rng.randint(1, 20)) for i in range(cut, n)]
        teams = [0] * n
        for i in range(rng.randint(3, 8)):
            teams[i] = rng.randint(900, 1000)
        for i in range(cut, n):
            teams[i] = 1 if rng.random() < 0.05 else 0
    shown = [0] * n
    for i in range(n):
        shown[label[i] - 1] = teams[i]
    print(n)
    print(*shown)
    for u, v, t in roads:
        print(label[u], label[v], t)
    sys.exit()
if mode == "big":
    teams = arr(n, 900, 1000)
elif mode == "sparse":
    teams = [rng.choice([0, 0, 0, rng.randint(1, 50)]) for _ in range(n)]
else:
    teams = arr(n, 0, 9)
print(n)
print(*teams)
if n > 1:
    label = perm(n)
    ps = parents(n, kind)
    for i, p in enumerate(ps):
        t = rng.randint(900, 1000) if mode == "big" else rng.randint(1, 20)
        print(label[p - 1], label[i + 1], t)

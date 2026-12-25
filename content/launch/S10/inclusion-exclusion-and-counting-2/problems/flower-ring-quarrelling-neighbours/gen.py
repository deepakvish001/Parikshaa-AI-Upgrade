import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, kind = A[0], A[1]


def pick(n, count, pool):
    every = [(u, v) for u in pool for v in pool if u < v]
    return rng.sample(every, min(count, len(every)))


if kind in ("any", "path", "cycle", "star", "dense", "short", "full", "none"):
    n = rng.randint(3, 8)
    if kind == "any":
        pairs = pick(n, rng.randint(1, 8), range(1, n + 1))
    elif kind == "path":
        order = perm(n)
        pairs = list(zip(order, order[1:]))[: rng.randint(2, n - 1)]
    elif kind == "cycle":
        order = perm(n)
        pairs = [(order[i - 1], order[i]) for i in range(n)]
    elif kind == "star":
        pairs = [(1, v) for v in range(2, n + 1)][: rng.randint(2, n - 1)]
    elif kind == "dense":
        pairs = pick(n, rng.randint(n, 12), range(1, n + 1))
    elif kind == "short":
        k = rng.randint(3, max(3, n - 1))
        pairs = [(i, i % k + 1) for i in range(1, k + 1)] if k < n else [(1, 2), (2, 3), (1, 3)]
    elif kind == "full":
        order = perm(n)
        pairs = [(order[i - 1], order[i]) for i in range(n)]
        extra = [p for p in pick(n, 6, range(1, n + 1)) if p not in pairs and p[::-1] not in pairs]
        pairs += extra[: rng.randint(0, 3)]
    else:
        pairs = []
else:
    n = 100000 - rng.randint(0, 1)
    ids = rng.sample(range(1, n + 1), 40)
    if kind == "path":
        pairs = list(zip(ids, ids[1:]))[:18]
    elif kind == "matching":
        pairs = [(ids[2 * i], ids[2 * i + 1]) for i in range(18)]
    elif kind == "star":
        pairs = [(ids[0], v) for v in ids[1:19]]
    elif kind == "clique":
        pairs = pick(n, 18, ids[:7])
    elif kind == "ring":
        n = 18
        order = perm(n)
        pairs = [(order[i - 1], order[i]) for i in range(n)]
    elif kind == "oddring":
        n = 17
        order = perm(n)
        pairs = [(order[i - 1], order[i]) for i in range(n)]
    else:
        pairs = pick(n, 18, ids[:14])
rng.shuffle(pairs)
print(n, len(pairs))
for u, v in pairs:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)

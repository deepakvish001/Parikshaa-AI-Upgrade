import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]


def two(lo=1, hi=None):
    hi = n if hi is None else hi
    a = rng.randint(lo, hi)
    b = rng.randint(lo, hi - 1)
    return a, b + (b >= a)


pairs = []
if kind == "ring":
    # one ring through all caves again and again
    pairs = [(i % n + 1, (i + 1) % n + 1) for i in range(m)]
elif kind == "twice":
    # the same tree at the start and at the end, noise between them
    tree = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    rng.shuffle(tree)
    free = max(0, m - 2 * len(tree))
    pairs = tree + [two() for _ in range(free)] + rng.sample(tree, len(tree))
elif kind == "split":
    # half of a tree first, the other half last
    tree = [(rng.randint(max(1, i - 5), i - 1), i) for i in range(2, n + 1)]
    rng.shuffle(tree)
    half = len(tree) // 2
    free = max(0, m - len(tree))
    pairs = tree[:half] + [two() for _ in range(free)] + tree[half:]
elif kind == "path":
    pairs = [(i, i + 1) for i in range(1, n)]
    rng.shuffle(pairs)
    while len(pairs) < m:
        i = rng.randint(1, n - 1)
        pairs.append((i, i + 1))
elif kind == "same":
    pairs = [(1, 2)] * m
elif kind == "small":
    s = max(2, n // 10)
    pairs = [two(1, s) if rng.random() < 0.6 else two() for _ in range(m)]
elif kind == "every":
    # each block of tunnels joins all caves, so long runs are safe
    while len(pairs) < m:
        name = list(range(1, n + 1))
        rng.shuffle(name)
        pairs += [(name[i], name[i + 1]) for i in range(n - 1)]
else:
    pairs = [two() for _ in range(m)]
pairs = pairs[:m]
if k == 0:
    # k is a few more than the groups with all tunnels open, so the border is tight
    up = list(range(n + 1))
    left = n
    for a, b in pairs:
        while up[a] != a:
            up[a] = up[up[a]]
            a = up[a]
        while up[b] != b:
            up[b] = up[up[b]]
            b = up[b]
        if a != b:
            up[a] = b
            left -= 1
    k = min(n, left + rng.randint(0, 2))
print(n, m, k)
for a, b in pairs:
    print(*((a, b) if rng.random() < 0.5 else (b, a)))

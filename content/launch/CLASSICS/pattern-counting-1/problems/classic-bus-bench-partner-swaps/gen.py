import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


m, kind = A[1], A[2]
if kind == "random":
    row = perm(2 * m)
else:
    ids = perm(m)
    pairs = [[2 * k - 1, 2 * k] for k in ids]
    if kind in ("ring", "rings", "twos"):
        size = m if kind == "ring" else (2 if kind == "twos" else max(2, int(m ** 0.5)))
        for s in range(0, m, size):
            block = pairs[s:s + size]
            rights = [p[1] for p in block]
            for i, p in enumerate(block):
                p[1] = rights[(i + 1) % len(block)]
    for p in pairs:
        if rng.random() < 0.5:
            p.reverse()
    if kind == "far":
        lefts = [2 * k - 1 for k in range(1, m + 1)]
        rights = [2 * k for k in range(1, m + 1)]
        rights = rights[1:] + rights[:1]
        pairs = [[lefts[i], rights[i]] for i in range(m)]
    rng.shuffle(pairs)
    row = [c for p in pairs for c in p]
    if kind == "reverse":
        row = list(range(2 * m, 0, -1))
    if kind == "split":
        row = list(range(1, 2 * m + 1, 2)) + list(range(2, 2 * m + 1, 2))
print(m)
print(*row)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
g = np.random.default_rng(seed)
out = [str(t)]


def unique(x, k):
    """Whether the closest table with k patterns is the only one."""
    s = np.linalg.svd(x - x.mean(axis=0), compute_uv=False)
    if k == 0 or k == len(s) or s[k - 1] < 1e-8:
        return True
    return s[k - 1] - s[k] > 0.02 * s[0]


for _ in range(t):
    while True:
        full = kind == "full"
        a = n if full else rng.randint(1, n)
        b = d if full else rng.randint(1, d)
        if kind == "square":
            a = b = rng.randint(2, min(n, d))
        r = min(a, b)
        if kind == "repeat":
            x = np.tile(g.integers(0, 60, (1, b)), (a, 1))
            x[0] += g.integers(0, 9, b) * (rng.random() < 0.7)
        elif kind == "small":
            x = g.integers(0, 10, (a, b))
        else:
            m = min(r, 6)
            u = g.normal(size=(a, m)) * (80 * 0.6 ** np.arange(m))
            x = g.integers(100, 600, b) + u @ g.normal(size=(m, b)) + g.normal(size=(a, b))
            x = np.clip(np.rint(x), 0, 999).astype(int)
        k = rng.randint(1, min(r, 4)) if full else rng.randint(0, r)
        if unique(x, k):
            break
    out.append("%d %d %d" % (a, b, k))
    out += [" ".join(map(str, row)) for row in x.tolist()]
print("\n".join(out))

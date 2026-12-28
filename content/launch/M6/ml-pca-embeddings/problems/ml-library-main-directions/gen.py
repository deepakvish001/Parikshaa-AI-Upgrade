import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
g = np.random.default_rng(seed)
out = [str(t)]


def clear(x):
    """How many of the leading variances are clearly apart."""
    c = x - x.mean(axis=0)
    v = np.append(np.linalg.eigvalsh(c.T @ c / (len(x) - 1))[::-1], -1e9)
    if v[0] < 1e-3:
        return 0
    k = 0
    while k < x.shape[1] and v[k] - v[k + 1] >= 0.012 * v[0]:
        k += 1
    return k


for _ in range(t):
    while True:
        full = kind == "full"
        a = n if full else rng.randint(2, n)
        b = d if full else rng.randint(1, d)
        if kind == "opposite":
            # two shelves that mirror each other: the largest entries are equal in size
            z = g.integers(0, 9, a)
            x = np.full((a, max(b, 2)), 20)
            x[:, 0] += z
            x[:, -1] -= z
        elif kind == "mixed":
            x = g.integers(0, 12, (a, b))
        else:
            m = min(b, 6)
            w = g.normal(size=(m, b))
            w /= np.linalg.norm(w, axis=1, keepdims=True)
            strength = 90 * 0.6 ** np.arange(m)
            x = g.integers(100, 700, b) + (g.normal(size=(a, m)) * strength) @ w + g.normal(size=(a, b))
            x = np.clip(np.rint(x), 0, 999).astype(int)
        k = clear(x)
        if k:
            break
    k = k if full or rng.random() < 0.5 else rng.randint(1, k)
    out.append("%d %d %d" % (x.shape[0], x.shape[1], k))
    out += [" ".join(map(str, row)) for row in x.tolist()]
print("\n".join(out))

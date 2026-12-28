import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("huge", "small", "hugeflat")
    m = n if fixed else rng.randint(1, n)
    if kind == "huge":
        T = [[round(rng.uniform(-900, 900), 1) for _ in range(m)] for _ in range(m)]
    elif kind == "small":
        T = [[round(rng.uniform(-0.009, 0.009), 5) for _ in range(m)] for _ in range(m)]
    elif kind == "hugeflat":
        T = [[rng.randint(-200, 200) for _ in range(m)] for _ in range(m)]
    elif kind == "order":
        T = [[0] * m for _ in range(m)]
        for i, j in enumerate(perm(m)):
            T[i][j - 1] = rng.choice([-1, 1]) * rng.randint(1, 9)
    elif kind == "tenth":
        T = [[rng.randint(-9, 9) / 10 for _ in range(m)] for _ in range(m)]
    else:
        T = [[rng.randint(-6, 6) for _ in range(m)] for _ in range(m)]
    if m >= 3 and (kind in ("flat", "hugeflat") or kind == "tenth" and rng.random() < 0.6):
        a, b, c = [x - 1 for x in perm(m)[:3]]
        p, q = rng.choice([(1, 1), (2, -1), (1, -2), (-1, 3)])
        T[c] = [round(p * x + q * y, 1) if kind == "tenth" else p * x + q * y for x, y in zip(T[a], T[b])]
    out += [str(m)] + [" ".join(str(v) if isinstance(v, int) else ("%.5f" % v).rstrip("0").rstrip(".") for v in r) for r in T]
print("\n".join(out))

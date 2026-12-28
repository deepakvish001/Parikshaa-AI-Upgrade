import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


from fractions import Fraction

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]


def whole(rows):
    """Is there exactly one answer?"""
    m = [[Fraction(v) for v in r] for r in rows]
    for c in range(len(m)):
        p = next((i for i in range(c, len(m)) if m[i][c] != 0), None)
        if p is None:
            return False
        m[c], m[p] = m[p], m[c]
        for i in range(c + 1, len(m)):
            f = m[i][c] / m[c][c]
            m[i] = [v - f * w for v, w in zip(m[i], m[c])]
    return True


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "circle")
    m = n if big else rng.randint(1, n)
    d = k if big else rng.randint(1, k)
    if big:
        order = perm(m)
        T = [[rng.uniform(-5, 5) for _ in range(m)] for _ in range(m)]
        for c in range(m):
            i = order[c] - 1 if kind == "full" else (c + 1) % m
            T[i][c] = rng.choice([-1, 1]) * rng.uniform(40, 90)
        rows = [" ".join("%.4g" % v for v in r) for r in T]
    else:
        top = {"tie": 1, "mix": 6, "two": 2}[kind]
        while True:
            T = [[rng.choice([-1, 1]) if kind == "tie" and rng.random() < 0.7 else rng.randint(-top, top) for _ in range(m)] for _ in range(m)]
            if whole(T):
                break
        rows = [" ".join(map(str, r)) for r in T]
    out += ["%d %d" % (m, d)] + rows
    out += [" ".join("%.1f" % rng.uniform(-99, 99) if big else str(rng.randint(-20, 20)) for _ in range(d)) for _ in range(m)]
print("\n".join(out))

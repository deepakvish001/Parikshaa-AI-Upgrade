import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


from fractions import Fraction

seed, t, n, kind = A[0], A[1], A[2], A[3]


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
    big = kind in ("full", "fulltiny")
    m = n if big else rng.randint(2 if kind in ("tiny", "minus") else 1, n)
    if big:
        order = perm(m)
        T = [[rng.uniform(-5, 5) for _ in range(m)] for _ in range(m)]
        for c in range(m):
            T[order[c] - 1][c] = rng.choice([-1, 1]) * rng.uniform(40, 90)
        rows = [["%.4g" % v for v in r] for r in T]
        if kind == "fulltiny" and order[0] != 1:
            rows[0][0] = "%de-20" % rng.randint(1, 9)
    else:
        while True:
            T = [[rng.randint(-6, 6) for _ in range(m)] for _ in range(m)]
            if kind == "zero":
                for i in range(m - 1):
                    T[i][i] = 0
            if kind in ("tiny", "minus"):
                T[0][0] = 0
            if kind == "minus":
                for i in range(1, m):
                    T[i][0] = -rng.randint(1, 6)
            if whole(T):
                break
        rows = [[str(v) for v in r] for r in T]
        if kind in ("tiny", "minus"):
            rows[0][0] = "%de-%d" % (rng.randint(1, 9), rng.randint(18, 20))
    b = ["%.2f" % rng.uniform(-900, 900) if big else str(rng.randint(-30, 30)) for _ in range(m)]
    out += [str(m)] + [" ".join(r) for r in rows] + [" ".join(b)]
print("\n".join(out))

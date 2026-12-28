import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from fractions import Fraction


def full_rank(rows, m):
    basis = []
    for r in rows:
        r = [Fraction(v) for v in r]
        for p, q in basis:
            k = r[p]
            r = [a - k * c for a, c in zip(r, q)]
        p = next((i for i, v in enumerate(r) if v != 0), None)
        if p is not None:
            basis.append((p, [v / r[p] for v in r]))
            if len(basis) == m:
                return True
    return False


seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    while True:
        d = 4 if kind == "full" else rng.randint(1, 4 if n > 30 else 3)
        m = n if kind == "full" else rng.randint(min(n, d + 2), n)
        top = 100 if kind in ("full", "far") else rng.choice([2, 4, 9])
        X = [[rng.randint(-top, top) if j % 2 else rng.randint(0, top) for j in range(d)] for _ in range(m)]
        if kind == "far":
            X[rng.randrange(m)] = [rng.choice([-1000, 1000, 700]) for _ in range(d)]
        if kind == "alone":
            j, one = rng.randrange(d), rng.randrange(m)
            same = rng.randint(0, 3)
            for i in range(m):
                X[i][j] = same if i != one else same + rng.randint(1, 5)
        if full_rank([[1] + r for r in X], d + 1):
            break
    slope = [rng.uniform(-150, 150) / max(top, max(abs(r[j]) for r in X)) for j in range(d)]
    y = [min(1000, max(0, 500 + sum(a * b for a, b in zip(slope, r)) + rng.gauss(0, 40))) for r in X]
    out.append("%d %d" % (m, d))
    out += ["%s %.1f" % (" ".join(map(str, r)), v) for r, v in zip(X, y)]
print("\n".join(out))

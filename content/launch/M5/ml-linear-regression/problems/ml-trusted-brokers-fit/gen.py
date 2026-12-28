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
            if r[p] != 0:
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
        big = kind == "full"
        d = 5 if big and t == 1 else rng.randint(1, 4 if big else 3)
        m = n if big else rng.randint(min(n, d + 3), n)
        b = rng.randint(2, 50 if big else 5)
        top = 100 if big or kind == "wide" else rng.choice([3, 6, 12])
        if kind == "whole":
            trust = [str(rng.randint(0, 4)) for _ in range(b)]
        elif kind == "zeros":
            trust = [rng.choice(["0", "0", "1", "2.5"]) for _ in range(b)]
        elif kind == "far":
            trust = [rng.choice(["0.05", "0.25", "20", "100"]) for _ in range(b)]
        else:
            trust = ["%.2f" % rng.uniform(0, 5) for _ in range(b)]
        slope = [rng.randint(-20, 20) / 10 for _ in range(d)]
        push = [rng.choice([0, 0, 40, 90, -30]) for _ in range(b)]
        rows = []
        for _ in range(m):
            who = rng.randrange(b)
            x = [rng.randint(-top, top) if j % 2 else rng.randint(0, top) for j in range(d)]
            y = 420 + sum(a * c for a, c in zip(slope, x)) * (0.4 if top == 100 else 5) + push[who] + rng.gauss(0, 15)
            rows.append((who, x, min(1000, max(0, y))))
        used = [[1] + x for who, x, y in rows if float(trust[who]) > 0]
        if len(used) >= d + 2 and full_rank(used, d + 1):
            break
    out += ["%d %d %d" % (m, d, b), " ".join(trust)]
    out += ["%d %s %.1f" % (who, " ".join(map(str, x)), y) for who, x, y in rows]
print("\n".join(out))

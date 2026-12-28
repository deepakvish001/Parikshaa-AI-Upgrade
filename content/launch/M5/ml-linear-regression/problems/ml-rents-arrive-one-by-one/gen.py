import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from fractions import Fraction


def decided(book, m):
    basis = []
    for r, _ in book:
        r = [Fraction(v) for v in [1] + r]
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
    big = kind in ("full", "long", "window")
    d = 4 if kind == "full" else rng.randint(1, 4 if big else 3)
    top = 200 if big else rng.choice([3, 6, 12])
    m = n if big else rng.randint(max(6, n // 2), n)
    slope = [rng.uniform(0, 600) / top for _ in range(d)]
    book, calls, drift, grow = [], [], 0.0, True
    while len(calls) < m:
        size = len(book)
        r = rng.random()
        if kind == "empties":
            if size == 0:
                grow = True
            if size >= d + 4:
                grow = False
            p_add, p_leave = (0.65, 0.05) if grow else (0.05, 0.6)
        elif kind == "window":
            p_add, p_leave = 0.4, (0.4 if size > 60 else 0.0)
        elif kind == "full":
            p_add, p_leave = (0.95, 0.0) if len(calls) < m // 3 else (0.1, 0.1)
        elif kind == "long":
            p_add, p_leave = 0.45, (0.35 if size > 30 else 0.0)
        else:
            p_add, p_leave = 0.45, 0.2
        if p_add <= r < p_add + p_leave and size:
            x, y = book.pop(0 if kind == "window" else rng.randrange(size))
            calls.append("- %s %d" % (" ".join(map(str, x)), y))
        elif r >= p_add and (size < d + 1 or (size >= 30 if big else decided(book, d + 1))):
            calls.append("? " + " ".join(str(rng.randint(0, top)) for _ in range(d)))
        else:
            if size and not big and rng.random() < 0.15:
                x, y = rng.choice(book)
            else:
                x = [rng.randint(0, top) for _ in range(d)]
                drift += rng.uniform(-1, 3)
                y = int(min(5000, max(0, 900 + sum(a * b for a, b in zip(slope, x)) + drift / 20 + rng.gauss(0, 120))))
            book.append((x, y))
            calls.append("+ %s %d" % (" ".join(map(str, x)), y))
    out.append("%d %d" % (m, d))
    out += calls
print("\n".join(out))

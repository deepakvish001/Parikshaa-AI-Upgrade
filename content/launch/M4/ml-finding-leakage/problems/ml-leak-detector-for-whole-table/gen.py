import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, u, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
KINDS = ["few", "few", "up", "down", "gapup", "gapdown", "id", "exact", "same", "empty", "holes", "sortedid"]


def show(v):
    if v is None:
        return "nan"
    w = "%.3f" % v
    w = w.rstrip("0").rstrip(".")
    return "0" if w == "-0" else w


out = [str(t)]
for case in range(t):
    full = kind in ("full", "ties", "tall")
    a = n if full else rng.randint(2, n)
    b = u if full else rng.randint(1, u)
    c = d if full else rng.randint(1, d)
    y = [int(rng.random() < rng.choice([0.3, 0.5])) for _ in range(a)]
    if kind == "oneside" and rng.random() < 0.5:
        y = [rng.randint(0, 1)] * a
    cols = []
    for j in range(c):
        k = "few" if kind == "ties" else rng.choice(["few", "same", "gapup"]) if kind == "rows" else rng.choice(KINDS)
        slip = rng.choice([0, 0.02, 0.1])
        if k == "few":
            col = [rng.randint(-1, 2) + (rng.randint(0, 1) if v else 0) for v in y]
        elif k in ("up", "down"):
            s = 1 if k == "up" else -1
            col = [s * (v if rng.random() >= slip else 1 - v) * 5 + rng.randint(0, 9 if full else 5) for v in y]
        elif k in ("gapup", "gapdown"):
            col = [None if (v == (k == "gapup")) == (rng.random() >= slip) else rng.randint(1, 4) for v in y]
        elif k == "id":
            col = rng.sample(range(100, 100 + 3 * a), a)
        elif k == "sortedid":
            place = sorted(range(a), key=lambda i: (y[i], rng.random()))
            col = [0] * a
            for r, i in enumerate(place):
                col[i] = 5000 - r
        elif k == "exact":
            col = [v / 1000 for v in rng.sample(range(-40000, 40000), a)]
        elif k == "same":
            col = [7] * a
        elif k == "empty":
            col = [None] * a
        else:
            col = [None if rng.random() < 0.3 else rng.randint(0, 3) + v for v in y]
        cols.append(col)
    rows = [[col[i] for col in cols] for i in range(a)]
    test = []
    for _ in range(b):
        row = list(rng.choice(rows))
        r = rng.random()
        if r < 0.4:
            j = rng.randrange(c)
            row[j] = None if row[j] is not None and rng.random() < 0.5 else rng.randint(0, 3)
        elif r < 0.6:
            other = rng.choice(rows)
            row = [x if rng.random() < 0.5 else z for x, z in zip(row, other)]
        test.append(row)
    bar = rng.choice([0.6, 0.75, 0.8, 0.9, 0.95, 1])
    out.append("%d %d %d %g" % (a, b, c, bar))
    out += [" ".join(map(show, r)) for r in rows]
    out.append(" ".join(map(str, y)))
    out += [" ".join(map(show, r)) for r in test]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    rows = n if kind in ("full", "faint") else rng.randint(1, n)
    cols = d if kind in ("full", "faint") else rng.randint(1, d)
    if kind == "square":
        cols = rows
    out.append("%d %d" % (rows, cols))
    base = [rng.randint(-9, 9) for _ in range(cols)]
    for _ in range(rows):
        if kind == "grey" and rng.random() < 0.4:
            row = [0.0] * cols
        elif kind == "faint":
            row = [rng.randint(-300, 300) / 1000000 for _ in range(cols)]
        elif kind == "copies":
            times = rng.choice([0.001, 0.5, 1, 7, 100])
            row = [x * times for x in base]
        elif kind == "full":
            row = [rng.randint(-1000000, 1000000) / 1000 for _ in range(cols)]
        else:
            row = [rng.randint(-50, 50) / 10 for _ in range(cols)]
        out.append(" ".join(("%.6f" if kind == "faint" else "%.3f") % x for x in row))
print("\n".join(out))

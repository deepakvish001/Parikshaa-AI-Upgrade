import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide", "tall")
    m, c = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    w = [rng.randint(0, 3) if kind != "wide" else rng.randint(0, 1000) for _ in range(c)]
    w[rng.randrange(c)] = rng.randint(1, 5)
    out += ["%d %d" % (m, c), " ".join(map(str, w))]
    for _ in range(m):
        if kind == "close" or (full and rng.random() < 0.3):
            row = [999990 + rng.randint(0, 1000) / 100 for _ in range(c)]
        elif kind == "huge" or (full and rng.random() < 0.3):
            row = [rng.choice([1, 1000, 1000000]) * rng.randint(1, 100) / 100 for _ in range(c)]
        elif kind == "equal":
            row = [rng.randint(1, 100000) / 100] * c
        else:
            row = [rng.randint(1, 500) / 100 for _ in range(c)]
        if kind == "never":
            row = [v + 900 if k == 0 else v for v, k in zip(row, w)]
        out.append(" ".join("%.2f" % v for v in row))
print("\n".join(out))

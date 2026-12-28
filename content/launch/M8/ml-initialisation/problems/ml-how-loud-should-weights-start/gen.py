import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, rows, cols, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    r = rows if kind == "full" else rng.randint(1, rows)
    c = cols if kind == "full" else rng.randint(1, cols)
    rule = rng.choice(["lecun", "xavier", "he"])
    form = rng.choice(["normal", "uniform"]) if kind not in ("normal", "uniform") else kind
    out.append("%s %s %d %d" % (rule, form, r, c))
    for _ in range(r):
        if form == "normal":
            out.append(" ".join("%.4f" % max(-6, min(6, rng.gauss(0, 1))) for _ in range(c)))
        else:
            out.append(" ".join("%.4f" % rng.random() for _ in range(c)))
print("\n".join(out))

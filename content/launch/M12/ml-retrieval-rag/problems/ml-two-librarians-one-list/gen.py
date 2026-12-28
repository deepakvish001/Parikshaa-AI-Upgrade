import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        m, depth, c, k = n, 1000, rng.randint(40, 80), 200
    else:
        m = rng.randint(1, n)
        depth, c, k = rng.randint(1, n), rng.randint(1, 8), rng.randint(1, n)
    w = [rng.randint(1, 500) / 100, rng.randint(1, 500) / 100]
    if kind in ("tie", "mirror"):
        w = [1.0, 1.0]
    if kind == "zero" and rng.random() < 0.7:
        w[rng.randrange(2)] = 0.0
    top = 3 if kind == "tie" else 500
    word = [rng.randint(0, top) if kind == "tie" else rng.randint(0, 500000) / 1000 for _ in range(m)]
    if kind in ("few", "full"):
        word = [x if rng.random() < 0.3 else 0 for x in word]
    if kind == "none":
        word = [0] * m
    sense = [rng.randint(-1, 1) if kind == "tie" else rng.randint(-1000, 1000) / 1000 for _ in range(m)]
    if kind == "mirror":
        sense = [round(1 - x / 250, 3) for x in word]
    out += ["%d %d %d %d" % (m, depth, c, k), "%.2f %.2f" % tuple(w), " ".join("%.3f" % x for x in word), " ".join("%.3f" % x for x in sense)]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "huge")
    a = n if full else rng.randint(1, n)
    b = d if full else rng.randint(1, d)
    top = {"mix": 3, "tie": 1, "full": 4, "huge": 50, "wild": 50}[kind]
    wide = {"mix": 4, "tie": 2, "full": 2, "huge": 80, "wild": 80}[kind]
    w = [rng.randint(-wide, wide) / 4 for _ in range(b)]
    out += ["%d %d" % (a, b), " ".join("%.2f" % x for x in w)]
    for _ in range(a):
        g = [rng.randint(-top, top) for _ in range(b)]
        o = list(g) if kind == "tie" and rng.random() < 0.3 else [rng.randint(-top, top) for _ in range(b)]
        out += [" ".join(map(str, g)), " ".join(map(str, o))]
print("\n".join(out))

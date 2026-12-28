import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    c = rng.choice([1, 3, 4])
    if kind == "full":
        c = 4
        h = rng.choice([100, 125, 200, 250])
        w = size // (h * c)
    elif kind == "tall":
        h, w = size // c, 1
    elif kind == "wide":
        h, w = 1, size // c
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    m = h * w * c
    if kind == "bright":
        vals = [rng.randint(240, 255) for _ in range(m)]
    elif kind == "tint":
        vals = [min(255, 60 * (i % c) + rng.randint(0, 40)) for i in range(m)]
    else:
        vals = [rng.randint(0, 255) for _ in range(m)]
    out.append("%d %d %d %d %d" % (h, w, m, rng.randrange(h), rng.randrange(w)))
    out.append(" ".join(map(str, vals)))
print("\n".join(out))

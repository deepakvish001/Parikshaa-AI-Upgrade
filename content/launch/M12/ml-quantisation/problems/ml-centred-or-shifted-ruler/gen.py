import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    b = rng.randint(2, 8)
    k = rng.choice(["bell", "pos", "neg", "far", "ends", "zero", "left"]) if kind in ("mix", "full") else kind
    top = rng.choice([4000, 20000, 60000])
    if k == "bell":
        v = [int(rng.gauss(0, top / 4)) for _ in range(m)]
    elif k == "pos":
        v = [rng.randint(0, top) for _ in range(m)]
    elif k == "neg":
        v = [-rng.randint(0, top) for _ in range(m)]
    elif k == "far":
        v = [rng.randint(top - top // 9, top) for _ in range(m)]
    elif k == "ends":
        v = [rng.choice([0, top + 1]) for _ in range(m)]
    elif k == "zero":
        v = [0] * m
    else:
        v = [rng.randint(-top, top // 5) for _ in range(m)]
    v = [max(-99000, min(99000, a)) for a in v]
    if any(v) and (max(0, max(v)) - min(0, min(v))) % 2 == 0:
        # an odd width (in units of 0.001) keeps the zero point off an exact half
        if max(v) > 0:
            top = max(v)
            v = [a + 1 if a == top else a for a in v]
        else:
            low = min(v)
            v = [a - 1 if a == low else a for a in v]
    out += ["%d %d" % (m, b), " ".join("%.3f" % (a / 1000) for a in v)]
print("\n".join(out))

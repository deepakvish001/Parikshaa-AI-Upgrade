import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "blanks"):
        a, b = n, p
        m = max(1, b // 3)
    else:
        a, b = rng.randint(1, n), rng.randint(1, p)
        m = rng.randint(1, b)
    cols = []
    for f in range(b):
        flat = rng.random() < {"flat": 0.6, "blanks": 0.7, "full": 0.1}.get(kind, 0.25)
        if flat:
            v = rng.randint(-9, 9)
            col = [v] * a
        elif kind == "tie":
            col = [rng.randint(0, 2) for _ in range(a)]
        elif kind in ("full", "blanks"):
            col = [rng.randint(-10000, 10000) / 10 for _ in range(a)]
        else:
            col = [rng.randint(-40, 40) / rng.choice([1, 2, 10]) for _ in range(a)]
            col = [round(v, 1) for v in col]
        if kind == "twin" and cols and rng.random() < 0.6:
            col = list(rng.choice(cols))
        cols.append(col)
    lead = rng.randrange(b)
    if kind in ("full", "blanks"):
        y = [min(100, max(0, int(50 + cols[lead][i] / 40 + rng.gauss(0, 9)))) for i in range(a)]
    elif kind == "tie":
        y = [rng.randint(0, 1) for _ in range(a)]
    else:
        y = [rng.randint(0, 100) for _ in range(a)]
    order = list(range(b))
    rng.shuffle(order)
    out.append("%d %d %d" % (a, b, m))
    out += [" ".join("%g" % cols[f][i] for f in range(b)) for i in range(a)]
    out += [" ".join(map(str, y)), " ".join(map(str, order))]
print("\n".join(out))

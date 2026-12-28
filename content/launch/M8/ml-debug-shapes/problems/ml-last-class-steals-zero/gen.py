import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    c = 12 if kind == "full" else rng.randint(2, 6)
    labels = [rng.randrange(c) for _ in range(m)]
    if kind == "zero":
        labels = [0] * m
    if kind == "ends":
        labels = [rng.choice([0, c - 1]) for _ in range(m)]
    out.append("%d %d" % (m, c))
    for y in labels:
        if kind == "tie":
            z = [rng.randint(0, 2) for _ in range(c)]
        elif kind == "huge":
            z = [round(rng.uniform(-1000, 1000), 2) for _ in range(c)]
        else:
            z = [round(rng.gauss(0, 2), 2) for _ in range(c)]
            if rng.random() < 0.7:
                z[y] = round(z[y] + rng.uniform(3, 9), 2)
            elif kind in ("zero", "ends"):
                z[y - 1] = round(z[y - 1] + 8, 2)
        out.append(" ".join(map(str, z)))
    out.append(" ".join(map(str, labels)))
print("\n".join(out))

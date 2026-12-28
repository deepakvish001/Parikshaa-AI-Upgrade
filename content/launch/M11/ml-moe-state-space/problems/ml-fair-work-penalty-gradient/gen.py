import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    r = n if kind == "full" else rng.randint(1, n)
    E = 8 if kind == "full" else rng.randint(1, 6)
    weight = rng.choice([0.01, 0.5, 1, 3, 100, 2500])
    if kind in ("full", "wide"):
        weight = rng.choice([20000, 100000])
    p_real = {"real": 1.0, "filling": 0.3}.get(kind, 0.7)
    real = [1 if rng.random() < p_real else 0 for _ in range(r)]
    out.append("%d %d %s" % (r, E, weight))
    out.append(" ".join(map(str, real)))
    fav = rng.randrange(E)
    for i in range(r):
        shift = rng.randint(-4900, 4900) if kind == "huge" else 0
        if kind == "tie":
            row = [rng.choice([0, 0.25]) for _ in range(E)]
        else:
            row = [rng.randint(-12, 12) / 4 for _ in range(E)]
            if real[i]:
                row[fav] += 1
            else:
                row[(fav + 1) % E] += 3
        out.append(" ".join("%.2f" % (v + shift) for v in row))
print("\n".join(out))

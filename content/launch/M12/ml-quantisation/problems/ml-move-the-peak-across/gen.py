import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    big = kind in ("full", "deep")
    m = n if big else rng.randint(1, n)
    E = rng.randint(6, 8) if big else rng.randint(0, 8) if kind == "many" else rng.randint(0, 3 if m <= 4 else 1)
    if kind == "deep":
        E = 8
    a, w = [], []
    how = rng.choice(["free", "same", "small", "slope"]) if kind in ("mix", "many") else kind
    for j in range(m):
        if how == "small":
            x, y = rng.choice([1, 2, 3, 4, 6, 8]), rng.choice([1, 2, 3, 4, 6, 8])
        elif how == "same":
            x, y = 2 ** rng.randint(0, 6), 2 ** rng.randint(0, 6)
        elif how == "slope":
            s = rng.randint(0, 12)
            x, y = 2 ** s * rng.randint(4, 7), 2 ** (12 - s) * rng.randint(4, 7)
        elif how in ("full", "deep"):
            u = rng.uniform(0, 1)
            x = int(1000 * 1000 ** u * rng.uniform(0.2, 1))
            y = int(1000 * 1000 ** (1 - u) * rng.uniform(0.2, 1)) if how == "full" else rng.randint(1, 1000000)
        else:
            x, y = rng.randint(1, 1000), rng.randint(1, 1000)
        a.append(max(1, min(1000000, x)))
        w.append(max(1, min(1000000, y)))
    out += ["%d %d" % (m, E), " ".join(map(str, a)), " ".join(map(str, w))]
print("\n".join(out))

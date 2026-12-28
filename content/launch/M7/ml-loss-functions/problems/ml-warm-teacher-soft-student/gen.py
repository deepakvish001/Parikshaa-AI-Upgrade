import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    c = k if full else rng.randint(2, k)
    heat = 1.0 if kind == "cold" else rng.choice([1.5, 2.0, 4.0, 7.5, 20.0])
    mix = rng.choice([0.0, 1.0]) if kind == "ends" else rng.choice([0.1, 0.5, 0.7, 0.9])
    size = 1000 if kind == "far" else rng.choice([1, 3, 8])
    out.append("%d %d %.2f %.2f" % (m, c, heat, mix))
    out.append(" ".join(str(rng.randrange(c)) for _ in range(m)))
    for _ in range(m):
        out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(c)))
    for _ in range(m):
        if kind == "sure":
            row = [0] * c
            row[rng.randrange(c)] = 10000
        else:
            cuts = sorted(rng.randint(0, 10000) for _ in range(c - 1))
            row = [b - a for a, b in zip([0] + cuts, cuts + [10000])]
            if kind in ("zeros", "far") or rng.random() < 0.3:
                i, j = rng.randrange(c), rng.randrange(c)
                if i != j:
                    row[i] += row[j]
                    row[j] = 0
        out.append(" ".join("%.4f" % (v / 10000) for v in row))
print("\n".join(out))

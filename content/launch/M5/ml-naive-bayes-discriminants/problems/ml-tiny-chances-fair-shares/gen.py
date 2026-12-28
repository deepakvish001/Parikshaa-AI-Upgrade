import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, K, F, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    k = K if full else rng.randint(1, K)
    f = F if full else rng.randint(1, F)
    cuts = sorted(rng.randint(0, 10000) for _ in range(k - 1))
    pri = [b - a for a, b in zip([0] + cuts, cuts + [10000])]
    out.append("%d %d" % (k, f))
    out.append(" ".join("%.4f" % (x / 10000) for x in pri))
    base = [rng.choice([0, -1, -3, -40, -250]) if kind in ("tiny", "zero") else rng.choice([0, -1]) for _ in range(f)]
    if full:
        base = [rng.choice([-1, -2, -3]) for _ in range(f)]
    dead = 0.0 if kind in ("mix", "full", "tiny") else (0.7 if kind == "gone" else 0.35)
    for _ in range(k):
        row = []
        same = kind in ("tiny", "full")
        for j in range(f):
            v = rng.uniform(0.5, 1.0) if same else rng.uniform(0.05, 1.0)
            if full:
                v = rng.uniform(0.74, 0.76)
            row.append("%.2e" % (v * 10.0 ** base[j]) if not full else "%.3e" % (v * 10.0 ** base[j]))
        if rng.random() < dead:
            row[rng.randrange(f)] = "0"
        out.append(" ".join(row))
print("\n".join(out))

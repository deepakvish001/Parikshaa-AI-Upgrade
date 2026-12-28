import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V0, n0, L0, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    V = V0 if full else rng.randint(1, V0)
    n = n0 if full else rng.randint(1, n0)
    L = L0 if full else rng.randint(1, L0)
    out.append("%d %d %d" % (V, n, L))
    for r in range(V + 1):
        if full:
            row = [rng.randint(0, 100000) if rng.random() < 0.3 else 0 for _ in range(V)] + [rng.randint(0, 20000)]
        elif kind == "edge":
            row = [0] * (V + 1)
            for _ in range(rng.choice([2, 4, 8, 16])):
                row[rng.randint(0, V)] += 1
        elif kind == "dead":
            row = [rng.choice([0, 0, 1, 3]) for _ in range(V + 1)]
            if r < V and rng.random() < 0.4:
                row = [0] * (V + 1)
        else:
            row = [rng.choice([0, 1, 2, 5, 9]) for _ in range(V)] + [rng.randint(0, 3)]
        out.append(" ".join(map(str, row)))
    for _ in range(n):
        if kind in ("edge", "dead"):
            ds = [rng.choice([0, 0, 32, 64, 96, 128, 160, 192, 224, 255]) for _ in range(L)]
        else:
            ds = [rng.randint(0, 255) for _ in range(L)]
        out.append(" ".join("%.8f" % (d / 256) for d in ds))
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    d = rng.randint(1, 4)
    q = min(m, k) if kind in ("full", "far") else rng.randint(1, min(m, k))
    top = {"same": 1, "tiny": 3, "same0": 0}.get(kind, 1000)
    pts = [[rng.randint(0, top) for _ in range(d)] for _ in range(m)]
    if kind == "far":
        for p in pts:
            base = rng.choice([0, 500, 900])
            for a in range(d):
                p[a] = base + rng.randint(0, 100)
    u = [rng.randint(0, 9999) for _ in range(q)]
    if kind in ("same", "zero"):
        u = [rng.choice([0, 0, 5000, 2500, 9999]) for _ in range(q)]
    out.append("%d %d %d" % (m, d, q))
    out += [" ".join(map(str, p)) for p in pts]
    out.append(" ".join(map(str, u)))
print("\n".join(out))

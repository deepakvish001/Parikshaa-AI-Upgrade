import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "many") else rng.randint(1, n)
    d = 4 if kind == "full" else rng.randint(1, 4)
    q = rng.randint(1, k) if kind not in ("full", "many") else k
    ids = rng.sample(range(0, 1000000001), q)
    mid = [[rng.uniform(100, 900) for _ in range(d)] for _ in range(q)]
    pts, gr = [], []
    for i in range(m):
        c = rng.randrange(q)
        if kind == "lonely" and rng.random() < 0.6:
            c = 0
        if kind == "tiny":
            p = [str(rng.randint(0, 2)) for _ in range(d)]
        elif kind == "mixed":
            p = ["%.2f" % rng.uniform(0, 1000) for _ in range(d)]
        else:
            p = ["%.2f" % min(1000, max(0, rng.gauss(v, 60))) for v in mid[c]]
        pts.append(" ".join(p))
        gr.append(ids[c])
    out.append("%d %d" % (m, d))
    out += pts
    out.append(" ".join(map(str, gr)))
print("\n".join(out))

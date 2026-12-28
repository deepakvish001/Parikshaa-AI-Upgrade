import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, w, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
big = kind in ("huge", "full")
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d, h, v = (w, w, w) if full else (rng.randint(1, w), rng.randint(1, w), rng.randint(1, w))
    size = 50 if kind == "huge" else (1 if full else 2)
    put = lambda s: "%.2f" % rng.uniform(-s, s)
    base = [[put(size) for _ in range(d)] for _ in range(3)]
    out.append("%d %d %d %d" % (m, d, h, v))
    for _ in range(m):
        out.append(" ".join(rng.choice(base) if kind == "copies" else [put(size) for _ in range(d)]))
    for c in (h, h, v):
        for _ in range(d):
            out.append(" ".join(put(3 if kind == "huge" else 1) for _ in range(c)))
    p = {"blanks": 0.3, "none": 0.0, "full": 0.9}.get(kind, 0.7)
    real = [1 if rng.random() < p else 0 for _ in range(m)]
    if kind == "late":
        real = [0] * (m // 2) + [1] * (m - m // 2)
    out.append(" ".join(map(str, real)))
print("\n".join(out))

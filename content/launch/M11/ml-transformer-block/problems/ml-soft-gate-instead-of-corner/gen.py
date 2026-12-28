import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind, mode = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    w, e = (n, d) if mode == "full" else (rng.randint(1, n), rng.randint(1, d))
    k = rng.choice(["gelu", "gelu_tanh", "swiglu"]) if kind == "any" else kind
    m = 64 if mode == "full" else rng.choice([1, 1, 2, 3, 4, 8])
    h = 4 * e
    if k == "swiglu":
        h = 8 * e // 3
        h = (h + m - 1) // m * m
    size = e * h * (3 if k == "swiglu" else 2)
    top, wtop = {"huge": (300, 5), "full": (1, 0.3)}.get(mode, (2, 1))
    out.append("%d %d %s %d %d" % (w, e, k, m, size))
    for _ in range(w):
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(e)))
    out.append(" ".join("%.2f" % rng.uniform(-wtop, wtop) for _ in range(size)))
print("\n".join(out))

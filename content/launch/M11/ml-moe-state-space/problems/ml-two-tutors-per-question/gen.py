import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
def half(top):
    return "%.1f" % (rng.randint(-2 * top, 2 * top) / 2)
for _ in range(t):
    if kind == "full":
        m0, d, E, m, k = n, 8, 32, 6, 4
    else:
        m0, d, E, m = rng.randint(1, n), rng.randint(1, 5), rng.randint(1, 7), rng.randint(1, 4)
        k = rng.randint(1, E)
    if kind == "all":
        k = E
    if kind == "one":
        k = 1
    top = {"tie": 1, "huge": 100}.get(kind, 2)
    out.append("%d %d %d %d %d" % (m0, d, E, m, k))
    for _ in range(m0):
        out.append(" ".join(half(top) for _ in range(d)))
    base = [half(top) for _ in range(d)]
    R = [[half(top) for _ in range(E)] for _ in range(d)]
    if kind == "huge":
        # every tutor near the same large score, so the weights stay mixed
        R = [["%.1f" % max(-100.0, min(100.0, float(base[j]) + (rng.choice([0, 0, 0.5, -0.5]) if j == 0 else 0))) for _ in range(E)] for j in range(d)]
    out += [" ".join(r) for r in R]
    for _ in range(E * d):
        out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(m)))
print("\n".join(out))

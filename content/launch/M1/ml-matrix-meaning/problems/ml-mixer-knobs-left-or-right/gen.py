import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m, n, side = rng.randint(1, size), rng.randint(1, size), rng.choice("LR")
    if kind in ("square", "full"):
        m = n = size if kind == "full" else rng.randint(2, size)
    if kind == "tall":
        m, n, side = size, 1, "L"
    if kind == "wide":
        m, n, side = 1, size, "R"
    out.append("%d %d %s" % (m, n, side))
    for _ in range(m):
        out.append(" ".join("%.2f" % (rng.randint(-10000, 10000) / 100) for _ in range(n)))
    few = kind == "ones"
    out.append(" ".join("%.2f" % (rng.choice([0, 1, 1, -1]) if few else rng.randint(-1000, 1000) / 100) for _ in range(m if side == "L" else n)))
print("\n".join(out))

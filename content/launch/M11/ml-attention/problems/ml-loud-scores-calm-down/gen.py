import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def table(rows, cols, top):
    for _ in range(rows):
        if kind == "ties":
            out.append(" ".join(str(rng.randint(-1, 1)) for _ in range(cols)))
        else:
            out.append(" ".join("%.2f" % max(-100, min(100, rng.gauss(0, top))) for _ in range(cols)))


for _ in range(t):
    m, s, c = rng.randint(1, n), rng.randint(1, n), rng.randint(1, d)
    if kind == "wide":
        m, s, c = max(1, n // 5), n, d
    if kind == "square":
        c = s = min(n, d)
    out.append("%d %d %d" % (m, s, c))
    top = 40 if kind == "loud" else 1
    table(m, c, top)
    table(s, c, top)
print("\n".join(out))

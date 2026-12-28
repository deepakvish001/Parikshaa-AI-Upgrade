import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def table(rows, cols, top):
    for _ in range(rows):
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(cols)))


for _ in range(t):
    m, s = rng.randint(1, n), rng.randint(1, n)
    d, p = rng.randint(1, 5), rng.randint(1, 5)
    if kind == "square":
        m = s
    if kind == "wide":
        m, s = max(1, n // 5), n
    if kind == "tall":
        m, s = n, max(1, n // 5)
    if kind == "ties":
        out.append("%d %d %d %d" % (m, s, d, p))
        for _ in range(m + s):
            out.append(" ".join(str(rng.randint(-1, 1)) for _ in range(d)))
    else:
        top = 90 if kind == "loud" else 1.5
        out.append("%d %d %d %d" % (m, s, d, p))
        table(m + s, d, top)
    table(s, p, 50)
print("\n".join(out))

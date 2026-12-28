import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def row(c, top):
    return " ".join("%.3f" % rng.uniform(-top, top) for _ in range(c))


for _ in range(t):
    a, b, c = (n, d, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, k))
    if kind == "square":
        c = b
    top = 1 if kind == "full" else 10 if kind == "big" else 2
    out.append("%d %d %d" % (a, b, c))
    same = row(b, top)
    out += [same if kind == "same" else row(b, top) for _ in range(a)]
    out.append(row(b, top))
    out += [row(c, top) for _ in range(b)]
    out += [row(b, top) for _ in range(c)]
print("\n".join(out))

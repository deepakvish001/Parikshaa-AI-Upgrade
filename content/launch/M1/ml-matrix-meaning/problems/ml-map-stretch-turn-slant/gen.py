import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def num(lo, hi):
    return "%.2f" % (rng.randint(lo * 100, hi * 100) / 100)


for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    s = rng.randint(6, 8) if kind in ("full", "long") else rng.randint(0, 4)
    if kind in ("turns", "stretches", "slants"):
        s = rng.randint(1, 5)
    out.append("%d %d" % (s, m))
    for _ in range(s):
        k = {"turns": 0, "stretches": 1, "slants": 2}.get(kind, rng.randint(0, 2))
        if k == 0:
            out.append("turn " + ("%d.00" % (90 * rng.randint(-4, 4)) if kind == "quarter" else num(-360, 360)))
        elif k == 1:
            out.append("stretch " + num(-3, 3) + " " + num(-3, 3))
        else:
            out.append("slant " + num(-3, 3))
    for _ in range(m):
        out.append(num(-1000, 1000) + " " + num(-1000, 1000))
print("\n".join(out))

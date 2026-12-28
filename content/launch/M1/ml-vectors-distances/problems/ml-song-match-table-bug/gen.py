import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, k, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        mm, kk, dd = m, k, d
    else:
        mm, kk, dd = rng.randint(1, m), rng.randint(1, k), rng.randint(1, d)
    if kind == "square":
        mm = kk = dd
    top = 100000 if kind == "full" else rng.choice([300, 2000, 100000])
    rows = [[rng.randint(-top, top) for _ in range(dd)] for _ in range(mm + kk)]
    if kind == "ints":
        rows = [[100 * rng.randint(-2, 2) for _ in range(dd)] for _ in range(mm + kk)]
    if kind == "zeros":
        for r in range(mm + kk):
            if rng.random() < 0.4:
                rows[r] = [0] * dd
    if kind == "loud":
        rows = [[rng.randint(0, 900) for _ in range(dd)] for _ in range(mm + kk)]
        for r in range(1, mm + kk):
            if rng.random() < 0.6:
                g = rng.randint(1, 9)
                base = [min(v, 900) for v in rows[rng.randrange(r)]]
                rows[r] = [g * v for v in base]
    out.append("%d %d %d" % (mm, kk, dd))
    out += [" ".join("%.2f" % (v / 100) for v in r) for r in rows]
print("\n".join(out))

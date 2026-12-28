import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H, P, side, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for _ in range(t):
    full = kind in ("wide", "crowd")
    h = H if full else rng.randint(1, H)
    p = P if full else rng.randint(1, P)
    dd = d if full else 4 * rng.randint(1, d // 4)
    mm = m if full else rng.randint(1, m)
    base = 100 if full else rng.choice([2, 10, 100, 10000])
    grids = []
    for _ in range(p):
        if kind == "crowd":
            grids.append((1, 1))
        elif kind == "wide":
            grids.append((rng.randint(side // 2, side - 1), side))
        elif kind == "strip":
            grids.append(rng.choice([(1, rng.randint(1, side)), (rng.randint(1, side), 1)]))
        else:
            grids.append((rng.randint(1, side), rng.randint(1, side)))
    out.append("%d %d %d %d %d" % (h, p, dd, mm, base))
    out += ["%d %d" % g for g in grids]
    big = 60 if kind == "big" else 2
    for _ in range(h * sum(1 + r * c for r, c in grids)):
        out.append(" ".join(["%.2f" % rng.uniform(-big, big) for _ in range(2 * dd)] + ["%.2f" % rng.uniform(-9, 9) for _ in range(mm)]))
print("\n".join(out))

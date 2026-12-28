import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, b, d, many, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
import bisect
full = kind in ("full", "wide")
out = [str(t)]
for _ in range(t):
    m = n if full else rng.randint(1, n)
    bb = b if full else rng.randint(1, b)
    dd = d if full else rng.randint(1, d)
    spot = [rng.random() for _ in range(m)]
    size = [many if full else rng.randint(1, many) for _ in range(bb)]
    if kind == "alone":
        size = [m * 3 for _ in range(bb)]
    names = [rng.sample(range(1000001 if kind == "wide" or not full else 99), s) for s in size]
    if kind == "shared":
        names = [rng.sample(range(many + 1), s) for s in size]
    cut = [sorted(rng.random() for _ in range(s - 1)) for s in size]
    for i in range(m):
        row = []
        for k in range(bb):
            if kind == "skew":
                z = 0 if rng.random() < 0.7 else rng.randrange(size[k])
            else:
                z = bisect.bisect(cut[k], min(1, max(0, spot[i] + rng.gauss(0, 0.1))))
            row.append(names[k][min(z, size[k] - 1)])
        out.append(" ".join(map(str, row)))
    head = "%d %d %d" % (m, bb, dd)
    out.insert(len(out) - m, head)
    miss = [rng.choice([0, 0.2, 0.5, 0.9, 1]) if not full else 0.4 for _ in range(dd)]
    base = [rng.randint(-500, 500) for _ in range(dd)]
    for i in range(m):
        out.append(" ".join("nan" if rng.random() < miss[j] else "%g" % round(base[j] + 300 * spot[i] + rng.gauss(0, 20), 1) for j in range(dd)))
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, a, b, n, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7], A[8]
out = [str(t)]
for q in range(t):
    if kind == "full":
        steps, dd, aa, bb, nn, mm = T, d, a, b, n, m
        skip, cycle = T // 4, 5
    else:
        steps, dd, aa, bb, nn, mm = rng.randint(1, T), rng.randint(1, d), rng.randint(1, a), rng.randint(1, b), rng.randint(1, n), rng.randint(1, m)
        skip, cycle = rng.randint(0, steps), rng.randint(1, max(1, steps // 2))
    if kind == "late":
        skip, cycle = steps - 1, rng.randint(2, 5)
    if kind == "stops":
        steps = rng.randint(max(2, T // 2), T)
        skip, cycle = rng.randint(1, steps // 2), rng.randint(1, max(1, steps // 4))
    if kind in ("late", "stops", "full"):
        nn, mm = max(nn, 3), max(mm, 2)
    centre = [rng.uniform(-1.5, 1.5) for _ in range(dd * aa)] + [rng.uniform(0.5, 1.5) for _ in range(aa)] + [rng.uniform(-0.5, 1) for _ in range(aa)]
    centre += [rng.uniform(-1.5, 1.5) for _ in range(aa * bb)] + [rng.uniform(0.5, 1.5) for _ in range(bb)] + [rng.uniform(-0.5, 1) for _ in range(bb)]
    centre += [rng.uniform(-3, 3) for _ in range(bb)] + [rng.uniform(-5, 5)]
    out += ["%d %d %d" % (steps, skip, cycle), "%d %d %d %d %d" % (dd, aa, bb, nn, mm)]
    for s in range(1, steps + 1):
        far = 2.0 / s
        out.append(" ".join("%.3f" % (v + rng.uniform(-0.6 - far, 0.6 + far)) for v in centre))
    still = rng.randrange(dd) if kind == "still" else -1
    for i in range(nn + mm):
        out.append(" ".join("2.00" if j == still and i < nn else "%.2f" % rng.gauss(0.5, 1.5) for j in range(dd)))
print("\n".join(out))

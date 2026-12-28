import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        rows, cols, ns, nr = A[3], A[4], A[5], A[6]
        stride = rng.choice([4, 8, 16, 32])
    else:
        rows, cols, ns, nr = rng.randint(1, 4), rng.randint(1, 5), rng.randint(1, 3), rng.randint(1, 3)
        stride = rng.randint(1, 128)
    if kind == "touch":
        stride = 2 * rng.randint(2, 20)
        scales = [stride * rng.choice([0.5, 1, 1.5, 2, 3]) for _ in range(ns)]
        ratios = [rng.choice([0.25, 1, 4, 2.25, 9]) for _ in range(nr)]
    else:
        scales = [rng.uniform(max(1, stride / 2), min(1000, stride * 6)) for _ in range(ns)]
        ratios = [rng.choice([0.33, 0.5, 1, 2, 3, round(rng.uniform(0.1, 10), 2)]) for _ in range(nr)]
    out += ["%d %d %d %d %d" % (rows, cols, stride, ns, nr), " ".join("%.1f" % x for x in scales), " ".join("%.2f" % x for x in ratios)]
print("\n".join(out))

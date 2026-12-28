import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = rng.randint(1, 4) if kind != "full" else rng.randint(5, 20)
    if kind == "single":
        k = 1
    arrays = []
    for _ in range(k):
        size = max(1, n // k)
        if rng.random() < 0.4:
            r, c = (size if kind == "full" else rng.randint(1, size)), 0
        else:
            c = rng.randint(1, max(1, min(40, size)))
            r = max(1, size // c)
        scale = rng.choice([0.1, 1, 20]) if kind != "quiet" else 0.05
        if kind == "zero" and rng.random() < 0.7:
            scale = 0
        arrays.append((r, c, [rng.gauss(0, 1) * scale for _ in range(r * c if c else r)]))
    norm = sum(x * x for a in arrays for x in a[2]) ** 0.5
    limit = max(0.01, norm * rng.choice([0.2, 0.7, 1.5])) if kind != "quiet" else rng.uniform(5, 50)
    big = max(abs(x) for a in arrays for x in a[2])
    wall = max(0.01, big * rng.choice([0.1, 0.4, 0.8, 1.3]))
    out.append("%d %.4f %.4f" % (k, wall, limit))
    for r, c, xs in arrays:
        out += ["%d %d" % (r, c), " ".join("%.4f" % x for x in xs)]
print("\n".join(out))

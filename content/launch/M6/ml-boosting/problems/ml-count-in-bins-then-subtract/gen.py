import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, d, B, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
full = kind in ("full", "sparse")
for _ in range(t):
    a = m if full else rng.randint(1, m)
    k = d if full else rng.randint(1, d)
    top = B if full else rng.randint(2, B)
    others = 2500 if full else a + rng.randint(0, 6)
    used = list(range(top))
    if kind in ("gaps", "sparse"):
        used = sorted(rng.sample(used, max(1, top // 3)))
    small, large = [], []
    for i in range(a + others):
        far = full and i >= a
        size = rng.randint(20, 700) if far else 1
        bend = size * rng.randint(1, 9) if kind != "one" else size
        slope = round(rng.gauss(0, 3) * size ** 0.5) if far else rng.randint(-9, 9)
        slope = max(-9 * size, min(9 * size, slope))
        lean = 1 if slope > 0 else 0
        row = [rng.choice(used) if (f % 4 or rng.random() < 0.6) else used[(len(used) - 1) * lean] for f in range(k)]
        (small if i < a else large).append((slope, bend, size, row))
    table = [[[0, 0, 0] for _ in range(top)] for _ in range(k)]
    for slope, bend, size, row in small + large:
        for f in range(k):
            c = table[f][row[f]]
            c[0] += slope
            c[1] += bend
            c[2] += size
    lam = rng.choice([0, 0, 1, 5, 100])
    low = rng.choice([200, 1000]) if full else rng.choice([1, 1, 2, 3])
    out.append("%d %d %d %d %d" % (a, k, top, lam, low))
    out += [" ".join("%d %d %d" % tuple(c) for c in row) for row in table]
    out += ["%d %d %s" % (g, h, " ".join(map(str, row))) for g, h, _, row in small]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    nn = n if kind in ("full", "deep") else rng.randint(2, n)
    mm = m if kind in ("full", "deep") else rng.randint(1, m)
    sizes = set()
    while len(sizes) < nn:
        sizes.add(int(10 ** rng.uniform(0, 12)) if kind != "tiny" else rng.randint(1, 40))
    top = 6000 if kind == "deep" else rng.choice([10000, 9990, 9000, 6000])
    if kind == "smooth":
        values = set()
        mid, wide = rng.uniform(3, 8), rng.uniform(0.5, 3)
        for s in sorted(sizes):
            v = max(1, min(10000, round(10000 / (1 + math.exp(-(math.log10(s) - mid) / wide)))))
            while v in values and v < 10000:
                v += 1
            values.add(v)
        while len(values) < nn:
            values.add(rng.randint(1, 10000))
    else:
        values = set(rng.sample(range(1, top + 1), nn))
    values = sorted(values)
    longest = {"full": 200, "deep": 5000, "tiny": 6, "long": 400}.get(kind, 40)
    lengths = [rng.randint(longest // 2 if kind == "deep" else 1, longest) for _ in range(mm)]
    while True:
        c = rng.randint(1, 9999)
        if kind == "smooth":
            c = rng.choice([1000, 5000, 9000])
        if all(abs((values[-1] / 10000) ** k - c / 10000) > 1e-7 for k in lengths):
            break
        values[-1] = values[-1] - 1 if values[-1] - 1 > values[-2] else values[-1]
        kind = "again"
    out.append("%d %d %.4f" % (nn, mm, c / 10000))
    out.append(" ".join(map(str, sorted(sizes))))
    out.append(" ".join("%.4f" % (v / 10000) for v in values))
    out.append(" ".join(map(str, lengths)))
    kind = A[4]
print("\n".join(out))

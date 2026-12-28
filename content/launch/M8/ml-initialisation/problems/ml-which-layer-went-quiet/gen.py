import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, runs, L, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    r = runs if kind == "full" else rng.randint(1, runs)
    c = L if kind == "full" else rng.randint(2, L)
    out.append("%d %d" % (r, c))
    for _ in range(r):
        while True:
            g = rng.choice([-1, 1]) * rng.choice([0.2, 1, 2.5, 3.5, 6, 20]) / (c - 1)
            noise = rng.choice([0.05, 0.4])
            base = rng.uniform(-3, 2)
            if kind == "huge":
                g, base = rng.choice([-1, 1]) * rng.uniform(100, 250) / (c - 1), 0
            e = [base + g * (c - 1 - i) + rng.gauss(0, noise) for i in range(c)]
            row = ["%.3e" % (10 ** max(-299, min(299, v))) for v in e]
            what = rng.random()
            if what < 0.25:
                for i in range(rng.randint(1, max(1, c // 2))):
                    row[i] = "0"
            if 0.15 < what < 0.45 or kind == "holes":
                for _ in range(rng.randint(1, max(1, c // 2))):
                    row[rng.randrange(c)] = "0"
            if what > 0.96:
                keep = rng.randrange(-1, c)
                row = [v if i == keep else "0" for i, v in enumerate(row)]
            p = [(i, math.log10(float(v))) for i, v in enumerate(row) if v != "0"]
            if len(p) > 1:
                mx, my = sum(a for a, _ in p) / len(p), sum(b for _, b in p) / len(p)
                s = sum((a - mx) * (b - my) for a, b in p) / sum((a - mx) ** 2 for a, _ in p) * (c - 1)
                if abs(abs(s) - 3) < 0.00001:
                    continue
            break
        out.append(" ".join(row))
print("\n".join(out))

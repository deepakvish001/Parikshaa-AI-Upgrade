import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, k, kind = A[0], A[1], A[2], A[3]


def clear(w, d, l, z, width):
    n = w + d + l
    if n and abs(abs(w - l) - z * math.sqrt(n)) < 1e-5:
        return False
    p = (w + d / 2) / n if n else 0.5
    b = 2 * p * (1 - p) - width * width
    need = z * z * (b + math.sqrt(b * b + width * width * (1 - width * width))) / width ** 2
    return abs(need - round(need)) > 1e-5


out = [str(t)]
for _ in range(t):
    m = k if kind == "full" else rng.randint(1, k)
    z = rng.choice([1.0, 1.28, 1.64, 1.96, 2.58, 3.29]) if kind != "wide" else rng.randint(50, 400) / 100
    width = rng.randint(10, 200) / 1000 if kind == "full" else rng.randint(60, 900) / 1000
    rows = []
    while len(rows) < m:
        top = {"few": 4, "none": 2, "full": 100000, "wide": 60}.get(kind, 25)
        if kind == "full":
            top = rng.choice([10, 100, 1000, 100000])
        w, d, l = (rng.randint(0, top) for _ in range(3))
        if kind == "sweep" or (kind == "full" and rng.random() < 0.2):
            w, d, l = rng.choice([(w, 0, 0), (0, 0, l), (w, 0, l // 8)])
        if kind == "tied":
            d *= 6
        for _ in range(50):
            if clear(w, d, l, z, width):
                break
            w += 1
        if not clear(w, d, l, z, width):
            width = round(width + 0.001, 3)
            rows = []
            continue
        rows.append((w, d, l))
    out.append("%d %.2f %.3f" % (m, z, width))
    out += [" ".join(str(r[i]) for r in rows) for i in range(3)]
print("\n".join(out))

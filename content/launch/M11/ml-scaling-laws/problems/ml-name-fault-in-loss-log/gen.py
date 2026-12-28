import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    nn = n if kind in ("full", "wide", "late") else rng.randint(2, n)
    w = rng.randint(1, max(1, min(nn - 1, nn // 3 if nn > 5 else 2)))
    p = rng.randint(1, max(1, min(nn - w, nn // 4 if nn > 5 else 2)))
    blow, gap, gain = rng.randint(2, 4), rng.randint(1, 30), rng.randint(1, 20)
    if kind == "wide":
        w, p = nn // 3, nn // 4
    if kind == "late":
        w, p = 50, nn // 10
    shape = rng.choice(["noise", "learn", "over", "flat", "bump", "nan", "slow"]) if kind != "tiny" else "noise"
    if kind == "wide":
        shape = rng.choice(["over", "flat"])
    if kind == "late":
        shape = rng.choice(["bump", "nan", "flat", "over"])
    tr, va = [], []
    top = rng.choice([3, 6, 20]) if kind == "tiny" else 20000
    for i in range(nn):
        x = i / nn
        a = b = 1.0
        if shape == "learn":
            a = b = math.exp(-3 * x)
        elif shape == "slow":
            a = b = math.exp(-6 * x) * 0.8 + 0.2 * (1 - x)
        elif shape == "over":
            a = math.exp(-3 * x) + 0.02
            b = math.exp(-3 * x) + 0.9 * max(0.0, x - 0.4) + 0.1
        elif shape == "flat":
            a = b = max(math.exp(-6 * x), 0.1) + (0.2 if 0.2 < x < 0.3 else 0)
        elif shape in ("bump", "nan"):
            a = b = math.exp(-5 * x) + (3.0 * (x - 0.8) if shape == "bump" and x > 0.8 else 0)
        if shape == "noise":
            a, b = rng.randint(1, top), rng.randint(1, top)
        else:
            a = max(1, int(top * a * rng.uniform(0.97, 1.03)))
            b = max(1, int(top * b * rng.uniform(0.97, 1.03)))
        tr.append(a)
        va.append(b)
    if shape == "nan" or (kind == "tiny" and rng.random() < 0.15):
        i = rng.randint(nn * 3 // 4, nn - 1) if kind == "late" else rng.randrange(nn)
        rng.choice([tr, va])[i] = -1
    out += ["%d %d %d %d %d %d" % (nn, w, blow, gap, p, gain), " ".join(map(str, tr)), " ".join(map(str, va))]
print("\n".join(out))

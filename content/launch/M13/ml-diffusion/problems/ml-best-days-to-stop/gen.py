import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, big, d, jumps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "greedy")
    T = big if full else rng.randint(1, big)
    D = d if full else rng.randint(1, d)
    K = min(T, jumps) if full else rng.randint(1, min(T, jumps))
    shape = rng.choice(["cosine", "linear", "steps"])
    if shape == "cosine" or full:
        s = 0.02
        raw = [math.cos((k / (T + 1) + s) / (1 + s) * math.pi / 2) ** 2 for k in range(T + 1)]
    elif shape == "linear":
        b = rng.uniform(1, 9)
        raw = [math.exp(-0.01 - b * (k / T) ** 2) for k in range(T + 1)]
    else:
        raw = [rng.uniform(0.001, 0.999) for k in range(T + 1)]
    raw.sort(reverse=True)
    # whole hundred-millionths, strictly falling
    ints8, last = [], 99990000
    for k, r in enumerate(raw):
        v = min(int(r * 1e8), last - 1 if k else last)
        v = max(v, 100 + (T - k))
        ints8.append(v)
        last = v
    if kind == "zero":
        var = [0.0] * D
    elif kind == "wide":
        var = [rng.choice([0.01, 100.0, 1.0]) for _ in range(D)]
    else:
        var = [round(math.exp(rng.uniform(-3, 2)), 3) for _ in range(D)]
    out.append("%d %d %d" % (T, D, K))
    out.append(" ".join("%.8f" % (v / 1e8) for v in ints8))
    out.append(" ".join("%.3f" % v for v in var))
print("\n".join(out))

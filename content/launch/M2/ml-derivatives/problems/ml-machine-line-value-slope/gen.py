import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]


def go(name, c, z, s):
    if name == "add":
        return z + c, s
    if name == "scale":
        return z * c, s * c
    if name == "power":
        c = int(c)
        return z ** c, s * (c * z ** (c - 1) if c else 0.0)
    if name == "exp":
        return (math.exp(z), s * math.exp(z)) if z < 11 else (1e9, 1e9)
    if name == "log":
        return (math.log(z), s / z) if z >= 0.01 else (1e9, 1e9)
    return math.tanh(z), s * (1 - math.tanh(z) ** 2)


NAMES = ["add", "scale", "power", "exp", "log", "tanh"]
out = [str(t)]
for _ in range(t):
    kk = k if kind in ("full", "deep") else rng.randint(0, k)
    mm = m if kind == "full" else rng.randint(1, m)
    span = rng.choice([1, 2, 4])
    xs = ["%.3f" % rng.uniform(-span, span) for _ in range(mm)]
    if kind == "zero":
        xs = ["0.000" if rng.random() < 0.5 else w for w in xs]
    now = [(float(w), 1.0) for w in xs]
    steps = []
    tries = 0
    while len(steps) < kk:
        tries += 1
        weights = [3, 3, 5, 1, 1, 1] if kind == "zero" else [2, 2, 2, 3, 3, 2]
        name = rng.choices(NAMES, weights)[0]
        text = "0"
        if name in ("add", "scale"):
            text = "%.3f" % rng.uniform(-3, 3)
        if name == "add" and rng.random() < 0.6:
            text = "%.3f" % (rng.uniform(0.2, 1.5) - min(p[0] for p in now)) if abs(min(p[0] for p in now)) < 900 else "1.000"
        if name == "power":
            text = str(rng.choice([0, 1, 2, 2, 3, 4]) if kind == "zero" or rng.random() < 0.15 else rng.randint(1, 4))
        after = [go(name, float(text), z, s) for z, s in now]
        if tries > 300:
            name, text = "scale", "0.500"
            after = [go(name, 0.5, z, s) for z, s in now]
        if max(max(abs(z), abs(s)) for z, s in after) <= 2e4:
            now = after
            steps.append(name + " " + text)
    out.append("%d %d" % (kk, mm))
    out += steps
    out.append(" ".join(xs))
print("\n".join(out))

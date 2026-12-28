import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, k, kind = A[0], A[1], A[2], A[3]
LIM = 900000.0


def go(v, name, c):
    if name == "add":
        return v + c, 1.0
    if name == "times":
        return v * c, c
    if name == "square":
        return v * v, 2 * v
    if name == "relu":
        return (v, 1.0) if v > 0 else (0.0, 0.0)
    if name == "exp":
        return (math.exp(v), math.exp(v)) if v < 13 else (1e9, 1e9)
    s = 0.0 if v < -700 else 1 / (1 + math.exp(-v))
    return s, s * (1 - s)


def make(m):
    whole = kind == "zero"
    x = float(rng.randint(-3, 3)) if whole else round(rng.uniform(-4, 4), 2)
    v, d, steps = x, 1.0, []
    clear = True  # a 0 that a relu made of a number well below 0, not one left over by rounding
    for _ in range(m):
        for _try in range(60):
            if whole:
                name = rng.choice(["add", "times", "square", "relu", "relu"])
                c = float(rng.randint(-3, 3))
                if name == "add" and rng.random() < 0.6:
                    c = -v
                if name == "times" and c == 0:
                    c = 2.0
            elif kind == "far":
                name = rng.choice(["sigmoid", "times", "add", "relu"])
                c = rng.choice([-900.0, 900.0, 750.5, -1000.0, 3.0])
            else:
                name = rng.choice(["add", "add", "times", "times", "square", "relu", "sigmoid", "exp"])
                c = round(rng.uniform(-3, 3), 2)
                if name == "times" and abs(c) < 0.2:
                    c = 1.5
            if name not in ("add", "times"):
                c = 0.0
            if abs(c) > 1000 or (name == "relu" and not whole and abs(v) < 1e-6 and not clear):
                continue
            u, s = go(v, name, c)
            if abs(u) > LIM or abs(d * s) > 300000:
                continue
            if kind in ("mix", "long") and (abs(u) > 50 or not 0.02 < abs(d * s) < 50) and _try < 59:
                continue
            break
        else:
            name, c = "add", 1.0
            u, s = go(v, name, c)
        clear = (name == "relu" and v < 0) or (clear and v == 0 and name in ("relu", "times", "square"))
        v, d = u, d * s
        steps.append((name, c))
    return x, steps


def fine(x, steps):
    v, local = x, []
    for name, c in steps:
        v, s = go(v, name, c)
        local.append(s)
        if abs(v) > LIM:
            return False
    g = 1.0
    for s in reversed(local):
        g *= s
        if abs(g) > LIM:
            return False
    return True


out = [str(t)]
for _ in range(t):
    m = k if kind == "long" else rng.randint(1, k)
    for _again in range(40):
        x, steps = make(m)
        if fine(x, steps):
            break
    else:
        x, steps = 1.5, [("add", 0.25)] * m
    out.append("%.2f %d" % (x, m))
    out += ["%s %.2f" % s for s in steps]
print("\n".join(out))

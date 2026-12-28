import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def attempt(op, val, reach):
    k = len(val)
    i = k - 1 if rng.random() < 0.6 else rng.randrange(k)
    x, g = val[i], reach[i]
    if op in ("add", "mul"):
        j = rng.randrange(k)
        y, h = val[j], reach[j]
        if op == "add":
            return "add %d %d" % (i, j), x + y, 1 + g + h
        return "mul %d %d" % (i, j), x * y, 1 + abs(y) * g + abs(x) * h
    if op == "tanh":
        v = math.tanh(x)
        return "tanh %d" % i, v, 1 + (1 - v * v) * g
    if op == "exp":
        if not -2000 <= x <= 13:
            return None
        return "exp %d" % i, math.exp(x), 1 + math.exp(x) * g
    p = rng.choice([0, 1, 2, 3, -1, -2, 0.5, 1.5, 4]) if kind != "zero" else rng.choice([0, 0, 1, 2])
    if (x < 0 and p != int(p)) or (x == 0 and p != 0 and p < 1) or (x != 0 and abs(math.log(abs(x)) * (abs(p) + 1)) > 200):
        return None
    d = 0.0 if p == 0 else abs(p * x ** (p - 1))
    return "pow %d %g" % (i, p), x ** p, 1 + d * g


for _ in range(t):
    m = n if kind in ("full", "chain") else rng.randint(1, n)
    rows, val, reach = [], [], []
    for k in range(m):
        got = None
        for _ in range(15):
            if k == 0 or (rng.random() < 0.2 and kind != "chain"):
                break
            ops = {"far": ["tanh", "exp", "add", "mul", "pow"], "chain": ["tanh", "exp", "pow", "tanh"]}.get(kind, ["tanh", "exp", "pow", "add", "mul"])
            got = attempt(rng.choice(ops), val, reach)
            if got and abs(got[1]) <= 1e6 and got[2] <= 1e6:
                break
            got = None
        if got is None:
            if kind == "far":
                s = "%d" % rng.choice([-1, 1, -1500, 800, 20, -20, 100000, -100000, 0])
            elif kind == "zero":
                s = "%d" % rng.randint(-1, 1)
            else:
                s = "%.*f" % (rng.randint(0, 3), rng.uniform(-3, 3))
            got = ("leaf " + s, float(s), 1.0)
        rows.append(got[0])
        val.append(got[1])
        reach.append(got[2])
    out += [str(m)] + rows
print("\n".join(out))

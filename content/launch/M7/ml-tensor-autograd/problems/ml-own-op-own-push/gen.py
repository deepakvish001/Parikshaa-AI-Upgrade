import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, size, most, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def number():
    if kind == "half":
        return "%.2f" % (rng.randint(-14, 14) / 4)
    if kind == "far":
        return "%.2f" % (rng.choice([-1000, 1000, 700, -745, 0]) + rng.randint(-200, 200) / 100 * 0.0 + rng.choice([0, 0, -1.25, -0.5]) * (1 if rng.random() < 0.5 else 0))
    if kind == "big":
        return "%.2f" % rng.uniform(-900, 900)
    return "%.2f" % rng.uniform(-4, 4)


for _ in range(t):
    r, c = (size, 60) if kind == "big" else (rng.randint(1, size), rng.randint(1, size))
    tape, info = [], []  # info: rows, cols, bound, exact kind

    def leaf(r, c):
        vals = [min(1000.0, max(-1000.0, float(number()))) for _ in range(r * c)]
        tape.append("leaf %d %d " % (r, c) + " ".join("%.2f" % v for v in vals))
        info.append((r, c, max(abs(v) for v in vals), "grid"))

    leaf(r, c)
    if rng.random() < 0.6:
        leaf(r, c)
    if kind != "big" and rng.random() < 0.5:
        leaf(r, 1)
    want = rng.randint(1, most)
    while want > 0:
        op = rng.choice(["add", "mul", "scale", "tanh", "top", "top", "snap", "snap", "snap"])
        fresh = [i for i in range(len(info)) if i >= len(info) - 3]
        a = rng.choice(fresh)
        ra, ca, ba, ka = info[a]
        if op in ("add", "mul"):
            same = [i for i in range(len(info)) if info[i][:2] == (ra, ca)]
            b = rng.choice(same)
            top = ba + info[b][2] if op == "add" else ba * info[b][2]
            if top > 400000:
                continue
            tape.append("%s %d %d" % (op, a, b))
            info.append((ra, ca, top, "grid" if ka == info[b][3] == "grid" else "soft"))
        elif op == "scale":
            k = rng.choice([0.5, -1, 2, 0.25, -0.5])
            if ba * 2 > 400000:
                continue
            tape.append("scale %d %s" % (a, k))
            info.append((ra, ca, ba * abs(k), "grid" if ka == "grid" else "soft"))
        elif op == "tanh":
            tape.append("tanh %d" % a)
            info.append((ra, ca, 1.0, "tanh"))
        elif op == "top":
            tape.append("top %d" % a)
            info.append((ra, 1, ba + math.log(ca) + 0.01, "soft" if ca > 1 else ka))
        else:
            if ka == "soft":
                continue
            step = rng.choice([0.25, 0.5, 1, 2])
            lo = -rng.randint(0, 3) * step
            hi = lo + rng.randint(1, 5) * step
            if kind == "big":
                lo, hi = -400, 400
            tape.append("snap %d %s %s %s" % (a, step, lo, hi))
            info.append((ra, ca, max(abs(lo), abs(hi)), "grid"))
        want -= 1
    out.append(str(len(tape)))
    out += tape
print("\n".join(out))

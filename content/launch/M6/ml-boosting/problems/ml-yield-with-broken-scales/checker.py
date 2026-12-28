import math
import random
import sys


def rule(district, p):
    """The true yield of a farm. The generator holds the same rule."""
    if district == 0:
        return lambda x: 40.0 if x[0] > 50 else 20.0
    r = random.Random(district * 6151 + 29)
    parts = []
    for j, shape in zip(r.sample(range(p), 4), r.sample(["ramp", "hump", "step", "wave"], 4)):
        parts.append((j, shape, r.uniform(12, 20), r.uniform(30, 70), r.random() < 0.5))

    def truth(x):
        value = 16.0
        for j, shape, high, c, flip in parts:
            z = x[j] - c
            if shape == "ramp":
                s = min(1.0, max(0.0, (z + 25) / 50))
            elif shape == "hump":
                s = math.exp(-(z / 16) ** 2)
            elif shape == "step":
                s = 1.0 if z > 0 else 0.0
            else:
                s = 0.5 + 0.5 * math.sin(z / 11)
            value += high * (1 - s if flip else s)
        return value
    return truth


def refuse(why):
    print(why)
    sys.exit(1)


BAR = 3.2
data = open(sys.argv[1]).read().split()
said = open(sys.argv[3]).read().split()
at, seen = 1, 0
for case in range(1, int(data[0]) + 1):
    district, n, m, p = (int(v) for v in data[at:at + 4])
    at += 4 + n * (p + 1)
    truth = rule(district, p)
    if len(said) < seen + m:
        refuse("case %d: too few predictions" % case)
    off = 0.0
    for i in range(m):
        farm = [float(v) for v in data[at + i * p:at + i * p + p]]
        try:
            value = float(said[seen + i])
        except ValueError:
            refuse("case %d: a prediction is not a number" % case)
        if not math.isfinite(value) or abs(value) > 1e9:
            refuse("case %d: a prediction is not a usable number" % case)
        off += abs(value - truth(farm))
    at += m * p
    seen += m
    if off / m > BAR + 1e-9:
        refuse("case %d: mean absolute error %.3f, the bar is %.1f" % (case, off / m, BAR))
if len(said) != seen:
    refuse("too many predictions")
sys.exit(0)

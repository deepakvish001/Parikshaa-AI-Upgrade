import math
import random
import sys


def rule(district, p):
    """The true yield of a farm, None for a missing reading. The generator holds the same rule."""
    if district == 0:
        return lambda x: 40.0 if x[0] is None or x[0] > 50 else 20.0
    r = random.Random(district * 7919 + 13)
    a, b, c = r.sample(range(p), 3)
    asks = {}
    for path in ("", "0", "1", "00", "01", "10", "11"):
        f = a if path == "" else (b if path == "0" else c) if len(path) == 1 else (c if path[0] == "0" else b)
        asks[path] = (f, round(r.uniform(35, 65), 1), r.random() < 0.5, r.choice([-1, 1]))

    def truth(x):
        path, value = "", 40.0
        while len(path) < 3:
            f, line, gone, sign = asks[path]
            up = gone if x[f] is None else x[f] > line
            value += sign * (12, 7, 3.5)[len(path)] * (1 if up else -1)
            path += "1" if up else "0"
        return value
    return truth


def refuse(why):
    print(why)
    sys.exit(1)


BAR = 2.8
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
        farm = [None if v == "nan" else float(v) for v in data[at + i * p:at + i * p + p]]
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

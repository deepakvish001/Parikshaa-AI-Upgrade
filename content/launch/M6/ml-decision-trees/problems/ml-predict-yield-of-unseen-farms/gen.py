import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def rule(district, p):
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


out = [str(t)]
for case in range(t):
    district = 0 if kind == "practice" else seed * 40 + case + 1
    p = 3 if kind == "three" else 6 if kind == "full" else rng.randint(3, 6)
    if kind == "practice":
        p = rng.randint(1, 3)
    truth = rule(district, p)
    share = {"clean": 0.0, "gaps": 0.3, "practice": 0.1}.get(kind, 0.15)
    farms = []
    for i in range(n + m):
        x = [None if rng.random() < share else round(rng.uniform(0, 100), 1) for _ in range(p)]
        if kind == "practice":
            # both sides of the line are there, and nothing lies close to it
            x[0] = rng.choice([None, 80.0, 90.0, 70.5]) if i % 2 else rng.choice([10.0, 20.5, 30.0])
        if kind == "whole":
            x = [None if v is None else float(round(v / 5) * 5) for v in x]
        farms.append(x)
    show = lambda x: " ".join("nan" if v is None else "%g" % v for v in x)
    out.append("%d %d %d %d" % (district, n, m, p))
    for x in farms[:n]:
        luck = 0 if kind == "practice" else rng.gauss(0, 6)
        out.append("%s %.1f" % (show(x), min(100.0, max(0.0, truth(x) + luck))))
    out += [show(x) for x in farms[n:]]
print("\n".join(out))

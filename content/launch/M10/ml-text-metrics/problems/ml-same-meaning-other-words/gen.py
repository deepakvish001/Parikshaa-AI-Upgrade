import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, d, M, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
big = kind in ("full", "long")


def num(v):
    s = "%.2f" % v
    s = s.rstrip("0").rstrip(".") if "." in s else s
    return "0" if s == "-0" else s


out = [str(t)]
for _ in range(t):
    v = V if big else rng.randint(1, V)
    k = d if big else rng.randint(1, d)
    m = M if big else rng.randint(1, M)
    out.append("%d %d %d" % (v, k, m))
    for _ in range(v):
        if kind == "zero" and rng.random() < 0.4:
            row = [0] * k
        elif big:
            row = [round(rng.gauss(0, 3), 1) for _ in range(k)]
        else:
            scale = rng.choice([1, 1, 10, 0.1])
            row = [rng.randint(-5, 9) * scale for _ in range(k)]
        out.append(" ".join(num(x) for x in row))
    marks = []
    for _ in range(m):
        x = [rng.randrange(v) for _ in range(L if big else rng.randint(1, L))]
        y = [w if rng.random() < 0.5 else rng.randrange(v) for w in x if rng.random() < 0.85]
        if kind == "copies":
            x = x + [x[0]] * rng.randint(1, 4)
        if kind == "extra":
            y = y + [rng.randrange(v) for _ in range(rng.randint(0, 5))]
        if kind in ("zero", "mix") and rng.random() < 0.1:
            y = []
        out += [" ".join(map(str, [len(x)] + x)), " ".join(map(str, [len(y)] + y))]
        marks.append(num(rng.randint(0, 40) / 4))
    if kind == "flat":
        marks = [marks[0]] * m
    out.append(" ".join(marks))
print("\n".join(out))

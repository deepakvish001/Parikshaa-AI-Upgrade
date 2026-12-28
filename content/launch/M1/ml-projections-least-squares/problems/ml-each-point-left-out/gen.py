import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def look(cols):
    # the freshest part of the worst column, and one minus the share of every mark
    done, worst = [], 1.0
    for c in cols:
        size = sum(v * v for v in c) ** 0.5
        if size == 0:
            return 0.0, []
        w = [float(v) for v in c]
        for _ in range(2):
            for q in done:
                f = sum(a * b for a, b in zip(w, q))
                w = [a - f * b for a, b in zip(w, q)]
        rest = sum(v * v for v in w) ** 0.5
        worst = min(worst, rest / size)
        if worst < 1e-9:
            return 0.0, []
        done.append([v / rest for v in w])
    return worst, [1 - sum(v * v for v in r) for r in zip(*done)]


def make():
    big = kind in ("full", "outlier")
    q = n if big else rng.randint(2 if kind in ("alone", "far") else 1, n)
    p = m if big else q if kind == "square" else rng.randint(min(m, q + 1), m)
    top = 1000 if big else rng.choice([3, 9, 30])
    cols = [[rng.randint(-top, top) for _ in range(p)] for _ in range(q)]
    if kind != "raw":
        cols[0] = [1] * p
    if kind == "alone":
        lone = rng.randrange(p)
        cols[-1] = [rng.choice([-4, 2, 7]) if i == lone else 0 for i in range(p)]
    if kind == "far":
        cols[1] = [v % 5 for v in cols[1]]
        cols[1][rng.randrange(p)] = rng.choice([-60, 80])
    if kind == "outlier":
        for j in range(1, q):
            cols[j] = [v % 7 - 3 for v in cols[j]]
            for i in range(j, p, max(2, p // 5)):
                cols[j][i] = rng.choice([-1000, 1000, 700])
    w = [rng.randint(-5, 5) for _ in range(q)]
    noise = 200 if big else 12
    y = [sum(cols[j][i] * w[j] for j in range(q)) + rng.randint(-noise, noise) for i in range(p)]
    if max(map(abs, y)) > 10000:
        y = [max(-10000, min(10000, v)) for v in y]
    worst, free = look(cols)
    if worst < 1e-3 or any(1e-11 < f < 1e-4 for f in free):
        return None
    return ["%d %d" % (p, q)] + [" ".join(str(c[i]) for c in cols) + " " + str(y[i]) for i in range(p)]


out = [str(t)]
for _ in range(t):
    case = None
    for _ in range(80):
        case = make()
        if case:
            break
    out += case or ["2 1", "1 6", "1 4"]
print("\n".join(out))

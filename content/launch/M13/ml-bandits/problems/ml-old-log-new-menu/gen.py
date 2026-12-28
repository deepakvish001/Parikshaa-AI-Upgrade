import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, cases, n, X, S, M, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]


def split(parts, least):
    cuts = sorted(rng.randint(0, 10000 - least * parts) for _ in range(parts - 1))
    ends = [0] + cuts + [10000 - least * parts]
    return [ends[i + 1] - ends[i] + least for i in range(parts)]


def show(row):
    return " ".join("%.4f" % (v / 10000) for v in row)


out = [str(cases)]
for _ in range(cases):
    if kind == "full":
        m, x, s, k = n, X, S, M
    else:
        m, x, s, k = rng.randint(1, n), rng.randint(1, X), rng.randint(1, S), rng.randint(1, M)
    old = [split(s, 100) for _ in range(x)]
    if kind == "rare" and s > 1:
        old = [[100] * (s - 1) + [10000 - 100 * (s - 1)] for _ in range(x)]
    true = [[rng.uniform(0, 5) for _ in range(s)] for _ in range(x)]
    rows = []
    for _ in range(m):
        q = 0 if rng.random() < 0.6 else rng.randrange(x)
        c = rng.choices(range(s), old[q])[0] if kind != "never" else 0
        r = min(5, max(0, rng.gauss(true[q][c], 0.7)))
        rows.append("%d %d %.4f %.2f" % (q + 1, c + 1, old[q][c] / 10000, r))
    out.append("%d %d %d %d" % (m, x, s, k))
    out += rows
    for q in range(x):
        out.append(" ".join("%.2f" % (0 if kind == "noguess" else min(5, max(0, v + rng.uniform(-1.5, 1.5)))) for v in true[q]))
    menus = []
    for j in range(k):
        if kind == "same" and menus and rng.random() < 0.7:
            menus.append(rng.choice(menus))
        elif kind == "sure" or (kind == "same" and rng.random() < 0.5):
            one = []
            for _ in range(x):
                c = rng.randrange(s)
                one.append(show([10000 if i == c else 0 for i in range(s)]))
            menus.append(one)
        elif kind == "never" and s > 1:
            menus.append([show([0] + split(s - 1, 0)) for _ in range(x)])
        else:
            menus.append([show(split(s, 0)) for _ in range(x)])
    for one in menus:
        out += one
print("\n".join(out))

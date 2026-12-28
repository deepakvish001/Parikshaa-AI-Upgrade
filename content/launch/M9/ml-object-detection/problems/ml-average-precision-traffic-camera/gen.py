import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, nt, nd, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    a, b = (nt, nd) if full else (rng.randint(0 if rng.random() < 0.05 else 1, nt), rng.randint(0 if rng.random() < 0.05 else 1, nd))
    classes = 4 if kind == "full" else 1 if full else rng.randint(1, 3)
    photos = 300 if kind == "full" else 40 if full else rng.randint(1, 3)
    mode = rng.choice(["area", "grid"])
    if full:
        lines = [0.5 + 0.05 * i for i in range(10)]
    else:
        lines = rng.sample([0.05, 0.2, 0.25, 0.3, 0.5, 0.6, 0.75], rng.randint(1, 3))
    out.append("%d %d %d %d %s" % (a, b, classes, len(lines), mode))
    out.append(" ".join("%g" % round(x, 2) for x in lines))
    big = 1700 if full else 5
    side = (40, 200) if full else (2, 5)
    truth = []
    for _ in range(a):
        x, y = rng.randint(0, big), rng.randint(0, big if full else 2)
        hard = 1 if rng.random() < (0.5 if kind == "hard" else 0.15) else 0
        truth.append([rng.randrange(photos), rng.randrange(classes), hard, x, y, x + rng.randint(*side), y + rng.randint(*side)])
    out += [" ".join(map(str, v)) for v in truth]
    for _ in range(b):
        if truth and rng.random() < 0.75:
            v = rng.choice(truth)
            r = 12 if full else 1
            x1, y1 = max(0, v[3] + rng.randint(-r, r)), max(0, v[4] + rng.randint(-r, r))
            box = [v[0], v[1], x1, y1, max(x1 + 1, v[5] + rng.randint(-r, r)), max(y1 + 1, v[6] + rng.randint(-r, r))]
            s = rng.betavariate(4, 2)
        else:
            x, y = rng.randint(0, big), rng.randint(0, big)
            box = [rng.randrange(photos), rng.randrange(classes), x, y, x + rng.randint(*side), y + rng.randint(*side)]
            s = rng.betavariate(2, 4)
        s = rng.choice([0.5, 0.7]) if kind == "tie" else round(s, 4)
        out.append(" ".join(map(str, box)) + " %g" % s)
print("\n".join(out))

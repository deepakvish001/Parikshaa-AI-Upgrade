import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, g, photos, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "crowd")
    a, b, p = (m, g, photos) if full else (rng.randint(0, m), rng.randint(0, g), rng.randint(1, photos))
    if kind == "hard":
        a = max(a, 2)
    top = 2000 if full else 6 if kind == "tight" else 12
    side = 200 if full else 4
    line = rng.choice([0.3, 0.5, 0.7]) if kind != "tight" else rng.choice([0.25, 0.33, 0.5, 0.2, 0.6, 1])
    out.append("%d %d %g" % (a, b, line))
    real = []
    for i in range(a):
        x, y = rng.randint(0, top - side), rng.randint(0, top - side)
        hard = 1 if rng.random() < (0.5 if kind == "hard" else 0.2) else 0
        real.append((i % p if full else rng.randrange(p), x, y, x + rng.randint(max(1, side // 3), side), y + rng.randint(max(1, side // 3), side), hard))
    out += [" ".join(map(str, r)) for r in real]
    for _ in range(b):
        score = rng.randint(0, 10000) / 10000 if full else rng.choice([0.2, 0.4, 0.6, 0.8]) if kind == "same" else rng.randint(0, 100) / 100
        if real and rng.random() < 0.75:
            r = rng.choice(real)
            move = side // 8 if full else 1
            x1, y1 = max(0, r[1] + rng.randint(-move, move)), max(0, r[2] + rng.randint(-move, move))
            box = (x1, y1, max(x1 + 1, min(top, r[3] + rng.randint(-move, move))), max(y1 + 1, min(top, r[4] + rng.randint(-move, move))))
            photo = r[0]
        else:
            x, y = rng.randint(0, top - side), rng.randint(0, top - side)
            box = (x, y, x + rng.randint(1, side), y + rng.randint(1, side))
            photo = rng.randrange(p + (0 if full else 1))
        out.append("%d %g %d %d %d %d" % ((photo, score) + box))
print("\n".join(out))

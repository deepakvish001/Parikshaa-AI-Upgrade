import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, k, kind = A[0], A[1], A[2], A[3], A[4]


def clip(v):
    return min(255, max(0, int(round(v))))


out = [str(t)]
for _ in range(t):
    if kind == "tiny":
        h, w = rng.randint(1, side), rng.randint(1, side)
        q = rng.randint(1, k)
        names = [[rng.randint(0, 255) for _ in range(3)] for _ in range(rng.randint(1, 7))]
        rows = [[rng.choice(names) for _ in range(w)] for _ in range(h)]
    else:
        h, w, q = side, side, k
        parts = k + (2 if kind == "busy" else 0)
        ink = []
        while len(ink) < parts:
            c = [rng.randint(20, 235) for _ in range(3)]
            if len(ink) > 60 or all(sum((a - b) ** 2 for a, b in zip(c, e)) > 3600 for e in ink) or rng.random() < 0.01:
                ink.append(c)
        rows = [[ink[0]] * w for _ in range(h)]
        for c in ink[1:]:
            a, b = rng.randint(max(2, side // 8), max(2, side // 3)), rng.randint(max(2, side // 8), max(2, side // 3))
            y, x = rng.randint(1, h - a), rng.randint(0, w - b)
            for i in range(y, y + a):
                rows[i][x:x + b] = [c] * b
        noise = 3 if kind == "flat" else 8
        rows = [[[clip(v + rng.gauss(0, noise)) for v in p] for p in r] for r in rows]
        if kind == "sky":
            rows = [[[clip(p[0] + 60 * i / h), p[1], clip(p[2] - 60 * i / h)] for p in r] for i, r in enumerate(rows)]
    out.append("%d %d %d" % (h, w, q))
    out += [" ".join(str(v) for p in r for v in p) for r in rows]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, s, kind = A[0], A[1], A[2], A[3], A[4]
import math


def send(H, x, y):
    a, b, c = [r[0] * x + r[1] * y + r[2] for r in H]
    return a / c, b / c, c


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "hard", "near")
    nn = n if full else rng.randint(min(8, n), n)
    ss = s if full else rng.randint(1, s)
    share = {"full": 0.35, "hard": 0.8, "near": 0.9}.get(kind, rng.choice([0, 0.2, 0.4, 0.6]))
    limit = rng.choice([0.5, 1.5, 3])
    # photo 1 is 800 wide and 600 high; the drone turned, rose and leaned a little
    a, k = rng.uniform(0, 6.283), rng.uniform(0.7, 1.4)
    lean, way = rng.uniform(0, 0.0006), rng.uniform(0, 6.283)
    if kind == "steep":
        lean = 0.0045
    g, h = lean * math.cos(way), lean * math.sin(way)
    ca, sa = k * math.cos(a), k * math.sin(a)
    # around the middle (400, 300) of the photo
    H = [[ca, -sa, 0], [sa, ca, 0], [g, h, 1]]
    H = [[r[0], r[1], r[2] - 400 * r[0] - 300 * r[1]] for r in H]
    H = [[r[i] + m * H[2][i] for i in range(3)] for r, m in zip(H, (rng.uniform(200, 600), rng.uniform(200, 400), 0))]
    rows = []
    for i in range(nn):
        x, y = rng.uniform(0, 800), rng.uniform(0, 600)
        if rng.random() < 0.15:
            # a fence: many spots on one line
            y = 0.5 * x + 100
        u, v, c = send(H, x, y)
        lie = rng.random() < share
        if kind == "steep" and c < 0 and abs(c) > 0.2:
            # the false picture of a spot behind the camera
            lie = False
        elif lie and kind == "mirror":
            u, v, c = send(H, 800 - x, y)
        elif lie and kind == "near" and c >= 0.25:
            # a small lie: hardly any sample is skipped, so every matrix must be tried
            a = rng.uniform(0, 6.283)
            u, v = u + 25 * math.cos(a), v + 25 * math.sin(a)
        elif lie or c < 0.25:
            u, v = rng.uniform(0, 800), rng.uniform(0, 600)
        m = rng.choice([0.1, 0.3]) * limit
        rows.append("%.2f %.2f %.2f %.2f" % (x, y, u + rng.gauss(0, m), v + rng.gauss(0, m)))
    asks = []
    while len(asks) < 3:
        x, y = rng.uniform(100, 700), rng.uniform(100, 500)
        if send(H, x, y)[2] > 0.3:
            asks.append("%.2f %.2f" % (x, y))
    miss = 0.000001 if kind in ("full", "near") else rng.choice([0.3, 0.05, 0.01, 0.0001])
    out.append("%d %d 3 %g %g %g" % (nn, ss, limit, rng.choice([500, 5000, 20000]), miss))
    out += rows + [" ".join(map(str, rng.sample(range(nn), 4))) for _ in range(ss)] + asks
print("\n".join(out))

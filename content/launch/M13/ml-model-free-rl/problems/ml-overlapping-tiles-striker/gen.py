import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
full = kind in ("full", "fine")
for _ in range(t):
    a, b = (n, m) if full else (rng.randint(1, n), rng.randint(1, m))
    W, H = (740, 700) if full else (rng.randint(20, 100), rng.randint(20, 100))
    w, h = rng.randint(5, 60), rng.randint(5, 60)
    K = rng.randint(1, 9)
    if kind == "full":
        w, h, K = 90, 70, 32
    if kind == "fine":
        w, h, K = 5, 6, 16
    if kind == "big":
        w, h = rng.randint(100, 1000), rng.randint(100, 1000)
    if kind == "edge":
        w, h, K = rng.randint(7, 25), rng.randint(7, 25), rng.randint(2, 8)
    alpha, gamma = rng.choice([0.1, 0.3, 0.5, 1]), rng.choice([0, 0.5, 0.9])
    if full:
        alpha, gamma = 0.3, 0.9

    def place():
        if kind == "edge":
            return rng.choice([0, 1, W - 1, W - 2]), rng.choice([0, H // 2, H // 3, H - 1])
        return rng.randrange(W), rng.randrange(H)

    out += ["%d %d %d %d %d" % (W, H, w, h, K), "%d %d" % (a, b), "%g %g" % (alpha, gamma)]
    seen = []
    x, y = place()
    for _ in range(a):
        seen.append((x, y))
        end = rng.random() < (0.6 if kind == "zero" else 0.25)
        x2, y2 = (-1, -1) if end else place()
        r = rng.choice([0, 0, 0, 1]) if kind == "zero" else rng.randint(-10, 10)
        out.append("%d %d %d %d %d" % (x, y, r, x2, y2))
        x, y = place() if end else (x2, y2)
    for _ in range(b):
        x, y = place()
        if rng.random() < 0.5:
            p = rng.choice(seen)
            x = min(W - 1, max(0, p[0] + rng.randint(-w // 3, w // 3)))
            y = min(H - 1, max(0, p[1] + rng.randint(-h // 3, h // 3)))
        out.append("%d %d" % (x, y))
print("\n".join(out))

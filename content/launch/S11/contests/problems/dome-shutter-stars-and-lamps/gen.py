import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, c = A[1], A[2], A[3]
W = 10**9
pts = []


def pt(lim):
    while True:
        x, y = rng.randint(-lim, lim), rng.randint(-lim, lim)
        if x or y:
            return x, y


def value(lim):
    return rng.choice([-1, 1]) * rng.randint(1, lim)


if kind == "rand":
    pts = [(*pt(c), value(9)) for _ in range(n)]
elif kind == "big":
    pts = [(*pt(c), value(W)) for _ in range(n)]
elif kind == "neg":
    pts = [(*pt(c), -rng.randint(1, 20)) for _ in range(n)]
elif kind == "pos":
    pts = [(*pt(c), W) for _ in range(n)]
elif kind == "lines":
    dirs = [pt(2) for _ in range(c)]
    for _ in range(n):
        x, y = rng.choice(dirs)
        m = rng.choice([-1, 1]) * rng.randint(1, 4)
        pts.append((x * m, y * m, value(12)))
elif kind == "walls":
    x, y = pt(max(1, c // 3))
    while len(pts) < n:
        m = rng.randint(1, 3)
        side = rng.choice([1, -1])
        if rng.random() < 0.5:
            pts.append((x * m * side, y * m * side, -rng.randint(50, 90)))
        else:
            a, b = pt(c)
            pts.append((a, b, rng.randint(1, 30)))
elif kind == "close":
    for i in range(n):
        s = rng.choice([1, -1])
        k = rng.randint(999000, 999999)
        pts.append((s * k, s * (k + 1), value(W)))
else:
    pts = [(*pt(c), W if i % 3 else -W) for i in range(n)]
print(n)
for p in pts:
    print(*p)

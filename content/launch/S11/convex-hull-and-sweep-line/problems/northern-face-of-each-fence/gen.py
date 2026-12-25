import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**7


def side(a, b, c):
    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (v > 0) - (v < 0)


def meet(s, t):
    a, b = s
    c, d = t
    if max(a[0], c[0]) > min(b[0], d[0]):
        return False
    if max(min(a[1], b[1]), min(c[1], d[1])) > min(max(a[1], b[1]), max(c[1], d[1])):
        return False
    return side(a, b, c) * side(a, b, d) <= 0 and side(c, d, a) * side(c, d, b) <= 0


segs = []
if kind in ("small", "tall", "wide"):
    R = 12
    H = 40 if kind == "tall" else 12
    tries = 0
    while len(segs) < n and tries < 2000:
        tries += 1
        x1 = rng.randint(0, R - 1)
        x2 = rng.randint(x1 + 1, min(R, x1 + (R if kind == "wide" else 7)))
        s = ((x1, rng.randint(0, H)), (x2, rng.randint(0, H)))
        if all(not meet(s, t) for t in segs):
            segs.append(s)
elif kind in ("slope", "bigslope"):
    big = kind == "bigslope"
    W = 10**6 if big else 20
    k = rng.choice([-4, -3, 3, 4])
    for c in range(n):
        x1 = rng.randint(-W, W - 2)
        x2 = rng.randint(x1 + 1, W)
        off = (c - n // 2) * (B // n if big else 3)
        segs.append(((x1, k * x1 + off), (x2, k * x2 + off)))
elif kind == "layers":
    gap = 2 * B // (n + 1)
    for c in range(n):
        lo = -B + gap * c
        x1 = rng.randint(-B, B - 2)
        x2 = rng.randint(x1 + 1, B)
        segs.append(((x1, lo + rng.randrange(gap - 1)), (x2, lo + rng.randrange(gap - 1))))
elif kind == "pyramid":
    gap = 2 * B // (n + 1)
    for c in range(n):
        y = -B + gap * c
        segs.append(((-B + c * 400, y), (B - c * 400, y)))
elif kind == "many":
    cols = 100
    w = 2 * B // cols
    for c in range(n):
        col, row = c % cols, c // cols
        x = -B + col * w
        y = -B + row * 90000
        segs.append(((x + rng.randint(0, w // 3), y + rng.randint(0, 40000)), (x + rng.randint(w // 2, w - 1), y + rng.randint(0, 40000))))
rng.shuffle(segs)
print(len(segs))
for (a, b) in segs:
    print(a[0], a[1], b[0], b[1])

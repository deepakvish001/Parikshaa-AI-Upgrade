import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**8 if n > 100 else 5
if kind == "random":
    pts = [(rng.randint(-3, 3), rng.randint(0, 2)) for _ in range(n)]
elif kind == "onex":
    c = rng.randint(-big, big)
    pts = [(c, rng.randint(-big, big)) for _ in range(n)]
else:
    s = rng.randint(-big, big)
    if kind == "half":
        s |= 1
    if kind == "edge":
        s = 0
    lo = max(-big, s - big)
    mid = s // 2
    pts = []
    while len(pts) < n:
        x = rng.randint(lo, mid)
        if kind == "edge" and not pts:
            x = -big
        y = rng.randint(0, 3) if n <= 100 else rng.randint(-big, big)
        if 2 * x == s:
            pts.append((x, y))
        elif len(pts) + 2 <= n:
            pts.append((x, y))
            pts.append((s - x, y))
        elif s % 2 == 0:
            pts.append((mid, y))
        else:
            pts.append(rng.choice(pts) if pts else (x, y))
    if kind == "dup":
        half = pts[: max(1, n // 2)]
        half = half + [(s - x, y) for x, y in half]
        half = half[:n]
        left = [p for p in half if 2 * p[0] < s] or half
        pts = half + [rng.choice(left) for _ in range(n - len(half))]
    rng.shuffle(pts)
    if kind == "broken":
        i = rng.randrange(n)
        pts[i] = (pts[i][0], pts[i][1] + 1 if pts[i][1] < big else pts[i][1] - 1)
    if kind == "swapy" and n >= 4:
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        rng.shuffle(ys)
        pts = list(zip(xs, ys))
print(n)
for x, y in pts:
    print(x, y)

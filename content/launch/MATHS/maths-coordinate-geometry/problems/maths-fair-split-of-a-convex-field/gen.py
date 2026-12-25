import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "square":
    n = 4
    s = rng.randint(1, 5)
    pts = [(0, 0), (s, 0), (s, s), (0, s)]
else:
    low = n // 2 if kind != "uneven" else (n - 2 if n < 100 else 3 * n // 5)
    up = n - low
    span = max(low, up) + (rng.randint(0, 6) if n < 100 else 100)
    xl = sorted([-span, span] + rng.sample(range(-span + 1, span), low - 2))
    xu = sorted([-span, span] + rng.sample(range(-span + 1, span), up - 2), reverse=True)
    h = span * span + 5
    sx = 1
    sy = 1
    if kind in ("huge", "uneven"):
        sx = big // span
        sy = big // h
    elif kind == "medium":
        sx, sy = 3, 1
    pts = [(a * sx, (a * a - h) * sy) for a in xl] + [(a * sx, (h - a * a) * sy) for a in xu]
turn = rng.randrange(len(pts))
pts = pts[turn:] + pts[:turn]
if kind != "square" and rng.random() < 0.5:
    pts.reverse()
print(len(pts))
for p in pts:
    print(*p)

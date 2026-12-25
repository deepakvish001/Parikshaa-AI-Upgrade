import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
B = 10**9
lamps, radii = [], []
if kind == "small":
    cx, cy = rng.randint(-2, 2), rng.randint(-2, 2)
    lamps = [(rng.randint(-5, 5), rng.randint(-5, 5), rng.randint(1, 5)) for _ in range(n)]
    radii = [rng.randint(0, 14) for _ in range(q)]
elif kind == "near":
    cx, cy = -rng.randint(0, 5), 0
    for i in range(n):
        a = rng.randint(B - 1000, B) if n > 30 else B - i
        dy = rng.choice((1, -1, 2, 0))
        lamps.append((a, dy, rng.randint(1, 3)))
    for j in range(q):
        a, b, r = lamps[rng.randrange(n)]
        base = a - cx
        radii.append(max(0, base + rng.choice((r, -r)) + rng.choice((-1, 0, 0, 1))))
elif kind == "far":
    cx, cy = -B, -B
    lamps = [(rng.randint(B // 2, B), rng.randint(B // 2, B), rng.randint(1, B)) for _ in range(n)]
    radii = [rng.randint(10**9, 4 * 10**9) for _ in range(q)]
elif kind == "cover":
    cx, cy = 0, 0
    lamps = [(rng.randint(-100, 100), rng.randint(-100, 100), rng.randint(B // 2, B)) for _ in range(n)]
    radii = [rng.choice((0, rng.randint(0, 500), rng.randint(0, B))) for _ in range(q)]
elif kind == "same":
    cx, cy = 7, 7
    lamps = [(10, 11, 5)] * n
    radii = [rng.choice((0, 9, 10, 11)) for _ in range(q)]
else:
    cx, cy = rng.randint(-B, B), rng.randint(-B, B)
    lamps = [(rng.randint(-B, B), rng.randint(-B, B), rng.randint(1, B)) for _ in range(n)]
    radii = [rng.randint(0, 4 * B) for _ in range(q)]
print(n, q, cx, cy)
for lamp in lamps:
    print(*lamp)
print(*radii)

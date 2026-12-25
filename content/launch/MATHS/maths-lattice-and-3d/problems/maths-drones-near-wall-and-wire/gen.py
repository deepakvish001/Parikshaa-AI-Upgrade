import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
C, U, R = 10**4, 1000, 30000
if kind in ("tiny", "border"):
    C, U, R = 4, 2, 5
def vec(k):
    while True:
        v = [rng.randint(-k, k) for _ in range(3)]
        if any(v):
            return v
normal, u = vec(U), vec(U)
if kind == "border":
    normal = rng.choice([[1, 2, 2], [1, 1, 1], [0, 3, 4], [1, 1, 0]])
    u = rng.choice([[1, 1, 1], [1, 2, 2], [1, 1, 0], [0, 0, 1]])
if kind == "huge":
    normal, u = [U, U, U], [U, -U, U - 1]
p = vec(C)
if kind == "border":
    p = [0, 0, 0]
pts = []
for i in range(n):
    if kind == "huge":
        pts.append([rng.choice([-C, C, rng.randint(-C, C)]) for _ in range(3)])
    elif kind == "same":
        pts.append([1, -2, 3])
    else:
        pts.append([rng.randint(-C, C) for _ in range(3)])
size = sum(v * v for v in normal)
print(n, q)
print(*normal)
print(*p, *u)
for pt in pts:
    print(*pt)
for i in range(q):
    if rng.random() < 0.5:
        x = rng.choice(pts)
        v = sum(s * t for s, t in zip(normal, x))
        r = rng.randint(0, R)
        if kind == "huge":
            d = max(-3 * 10**7, min(3 * 10**7, v + rng.choice([-1, 0, 1]) * int(r * size ** 0.5)))
        else:
            d = v + rng.randint(-R, R) if kind in ("tiny", "border", "same") else rng.randint(-10**7, 10**7)
        print(1, max(-3 * 10**7, min(3 * 10**7, d)), r)
    else:
        x = rng.choice(pts)
        w = [s - t for s, t in zip(x, p)]
        c = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
        base = int((sum(s * s for s in c) / sum(s * s for s in u)) ** 0.5)
        r = max(0, min(30000, base + rng.choice([-1, 0, 0, 1])))
        print(2, r)

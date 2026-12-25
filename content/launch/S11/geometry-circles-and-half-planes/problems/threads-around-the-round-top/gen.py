import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, radius, size, kind = A[1], A[2], A[3], A[4]
def ok(x, y):
    return x * x + y * y > radius * radius and abs(x) <= 100 and abs(y) <= 100
def draw(k=None):
    k = k or size
    while True:
        x, y = rng.randint(-k, k), rng.randint(-k, k)
        if ok(x, y):
            return (x, y)
pool = []
if kind == "tangent":
    # nails on the lines that touch the rim at the four axis points
    for t in range(-size, size + 1):
        for p in [(radius, t), (-radius, t), (t, radius), (t, -radius)]:
            if ok(*p):
                pool.append(p)
elif kind == "near":
    for x in range(-radius - 2, radius + 3):
        for y in range(-radius - 2, radius + 3):
            if ok(x, y) and x * x + y * y <= (radius + 2) ** 2:
                pool.append((x, y))
elif kind == "few":
    pool = [draw() for _ in range(3)]
elif kind == "ray":
    for k in range(1, 101):
        for p in [(3 * k, 4 * k), (-3 * k, -4 * k), (k, 0)]:
            if ok(*p):
                pool.append(p)
out = []
for i in range(n):
    if pool and (kind != "tangent" or rng.random() < 0.9):
        out.append(rng.choice(pool))
    elif kind == "far":
        side = rng.choice([-1, 1])
        other = rng.choice([-1, 1]) * rng.randint(1, 100)
        out.append(rng.choice([(side * 100, other), (other, side * 100)]))
    elif kind == "right":
        out.append((rng.randint(radius + 1, 100), rng.randint(-5, 5)))
    else:
        out.append(draw())
print(n, radius)
for p in out:
    print(*p)

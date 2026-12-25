import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
def draw():
    while True:
        x, y = rng.randint(-size, size), rng.randint(-size, size)
        if (x, y) != (0, 0):
            return (x, y)
if kind == "random":
    knots = [draw() for _ in range(n)]
elif kind == "same":
    knots = [draw()] * n
elif kind == "line":
    x, y = draw()
    knots = [rng.choice([(x, y), (-x, -y)]) for _ in range(n)]
elif kind == "two":
    pool = [draw(), draw()]
    knots = [rng.choice(pool) for _ in range(n)]
elif kind == "near":
    knots = [(rng.choice([-1, 0, 1]), rng.choice([-1, 1])) if i % 3 == 0 else draw() for i in range(n)]
elif kind == "half":
    knots = [(rng.randint(1, size), rng.randint(0, size)) for _ in range(n)]
elif kind == "ring":
    knots = []
    while len(knots) < n:
        x = rng.randint(-size, size)
        y = int((size * size - x * x) ** 0.5) * rng.choice([-1, 1])
        if (x, y) != (0, 0):
            knots.append((x, y))
elif kind == "slit":
    # far knots everywhere except a thin wedge around one direction
    knots = []
    while len(knots) < n:
        x, y = draw()
        if x * x + y * y > (size // 2) ** 2 and abs(3 * x - 2 * y) * 40 > max(abs(x), abs(y)) * 4:
            knots.append((x, y))
else:
    knots = [(size, size - i % (2 * size)) if i % 2 else (-size + i % (2 * size), size) for i in range(n)]
print(n)
for p in knots:
    print(*p)

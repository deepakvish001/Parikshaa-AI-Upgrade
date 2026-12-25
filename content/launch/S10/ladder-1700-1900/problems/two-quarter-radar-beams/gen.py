import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, R, kind = A[1], A[2], A[3]
print(n)


def point():
    while True:
        x, y = rng.randint(-R, R), rng.randint(-R, R)
        if x or y:
            return x, y


axes = [(1, 0), (0, 1), (-1, 0), (0, -1), (1, 1), (-1, 1), (-1, -1), (1, -1)]
for i in range(n):
    w = rng.randint(1, 9)
    if kind == "axis":
        a, b = rng.choice(axes)
        s = rng.randint(1, R)
        x, y = a * s, b * s
    elif kind == "clusters":
        a, b = rng.choice([(1, 0), (-1, 2), (-1, -2)])
        s = max(1, R // 3)
        x, y = a * s + rng.randint(-1, 1), b * s + rng.randint(-1, 1)
        x, y = max(-R, min(R, x)), max(-R, min(R, y))
        if not (x or y):
            x = 1
    elif kind == "heavy":
        x, y = point()
        w = rng.randint(999999000, 1000000000)
    elif kind == "ray":
        s = rng.randint(1, R)
        x, y = rng.choice([(s, s), (-s, -s)])
    elif kind == "far":
        x = rng.choice([-R, R])
        y = rng.randint(-R, R)
        if rng.random() < 0.5:
            x, y = y, x
    else:
        x, y = point()
    print(x, y, w)

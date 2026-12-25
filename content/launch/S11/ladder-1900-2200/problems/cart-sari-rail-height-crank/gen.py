import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
lanes = []
def add(a, b, length, h):
    lanes.append((a, b, length, h))
L = 10**6
if kind == "small":
    n = rng.randint(1, 6)
    up, down = rng.choice([0, 1, 2, 5]), rng.choice([0, 1, 3, 7])
    for _ in range(rng.randint(0, 10)):
        add(rng.randint(1, n), rng.randint(1, n), rng.randint(1, rng.choice([2, 20])), rng.randint(1, 6))
    if n > 2 and rng.random() < 0.6:
        for i in range(1, n):
            add(i, i + 1, rng.randint(1, 4), rng.randint(1, 8))
else:
    n = 25000
    up, down = 1000, 999
    if kind == "deadhub":
        n = 4
        up = down = 0
        for i in range(12500):
            add(1, 2, 1, i + 1)
            add(2, 3, 1, 12501 + i)
    elif kind == "zigzag":
        for i in range(1, n):
            add(i, i + 1, L, 1 if i % 2 else L)
    elif kind == "ladder":
        for i in range(1, 12000):
            add(i, i + 1, 1, L if i % 2 else 1)
            add(i, i + 1, L, rng.randint(1, 1000))
        add(12000, n, 1, 1)
    elif kind == "random":
        up, down = rng.randint(1, 1000), rng.randint(1, 1000)
        n = 8000
        for i in range(1, n):
            add(rng.randint(max(1, i - 30), i), i + 1, rng.randint(1, L), rng.randint(1, L))
        while len(lanes) < 25000:
            add(rng.randint(1, n), rng.randint(1, n), rng.randint(1, L), rng.randint(1, L))
    elif kind == "grid":
        side = 100
        n = side * side
        up, down = 1, 1000
        for r in range(side):
            for c in range(side):
                x = r * side + c + 1
                if c + 1 < side:
                    add(x, x + 1, rng.randint(1, 50), rng.randint(1, 20))
                if r + 1 < side:
                    add(x, x + side, rng.randint(1, 50), rng.randint(1, 20))
    else:
        for i in range(25000):
            add(rng.randint(1, 12000), rng.randint(1, 12000), rng.randint(1, L), rng.randint(1, L))
    rng.shuffle(lanes)
print(n, len(lanes), up, down)
for x in lanes:
    print(*x)

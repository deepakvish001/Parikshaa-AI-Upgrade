import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, R = A[1], A[2], A[3]
def pt():
    while True:
        x, y = rng.randint(-R, R), rng.randint(-R, R)
        if x or y:
            return x, y
print(n)
alive = []
centre = {}
def add(i, p):
    alive.append(i)
    centre[i] = p
    print("+", p[0], p[1])
def drop():
    j = rng.randrange(len(alive))
    alive[j], alive[-1] = alive[-1], alive[j]
    print("-", alive.pop())
def ask(x, y):
    print("?", max(-100000, min(100000, x)), max(-100000, min(100000, y)))
def rim():
    cx, cy = centre[alive[rng.randrange(len(alive))]]
    x, y = rng.choice([(2 * cx, 2 * cy), (2 * cx, 0), (0, 2 * cy), (cx + cy, cy - cx), (cx - cy, cx + cy)])
    off = rng.choice([0, 0, 0, 1, -1])
    ask(x + off, y)
big = 100000
for i in range(1, n + 1):
    if i == n:
        ask(*pt())
        continue
    roll = rng.random()
    if kind == "mixed":
        if roll < 0.4 or (not alive and roll < 0.7):
            add(i, pt())
        elif roll < 0.55 and alive:
            drop()
        else:
            ask(rng.randint(-R, R), rng.randint(-R, R))
    elif kind == "rim":
        if not alive or roll < 0.35:
            add(i, pt())
        elif roll < 0.5:
            drop()
        else:
            rim()
    elif kind == "churn":
        if not alive or (roll < 0.3 and len(alive) < 3):
            add(i, pt())
        elif roll < 0.55:
            drop()
        else:
            x, y = pt()
            ask(x, y)
    elif kind == "far":
        if i <= n // 2:
            add(i, (rng.randint(-1000, 1000), rng.randint(1, 1000)))
        else:
            ask(rng.randint(-big, big), rng.randint(50000, big) * rng.choice([1, 1, -1]))
    elif kind in ("ring", "lower", "upper"):
        if i <= n // 2:
            while True:
                x = rng.randint(-50000, 50000)
                y = int((2500000000 - x * x) ** 0.5)
                if kind == "lower" or (kind == "ring" and rng.random() < 0.5):
                    y = -y
                if x or y:
                    break
            add(i, (x, y))
        elif roll < 0.1 and alive:
            drop()
        elif roll < 0.6:
            rim()
        else:
            ask(rng.randint(-big, big), rng.randint(-big, big))
    else:  # gone
        if i <= n // 4:
            add(i, pt())
        elif i <= n // 2 and alive:
            drop()
        elif roll < 0.5 and alive:
            rim()
        else:
            ask(*pt())

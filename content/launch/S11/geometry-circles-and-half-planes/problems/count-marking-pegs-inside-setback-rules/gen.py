import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, W, kind = A[1], A[2], A[3]
C = 10**9


def clamp(v):
    return max(-C, min(C, v))


def rule(limit):
    while True:
        a, b = rng.randint(-limit, limit), rng.randint(-limit, limit)
        if a or b:
            return a, b


rules = []
if kind == "small":
    for _ in range(n):
        a, b = rule(rng.choice([1, 2, 5]))
        rules.append((a, b, rng.randint(-W, 3 * W)))
elif kind == "loose":
    for _ in range(n):
        a, b = rule(5)
        rules.append((a, b, clamp(rng.randint(0, 6 * W))))
elif kind == "thin":
    a, b = rule(7)
    c = rng.randint(-W, W)
    rules = [(a, b, c), (-a, -b, -c + rng.choice([0, 0, 1, -1]))]
    for _ in range(n - 2):
        x, y = rule(5)
        rules.append((x, y, clamp(rng.randint(W, 8 * W))))
    rules = rules[:n]
elif kind == "vertical":
    for _ in range(n):
        if rng.random() < 0.6:
            rules.append((rng.choice([-3, -2, -1, 1, 2, 3]), 0, rng.randint(-2, 2 * W)))
        else:
            a, b = rule(4)
            rules.append((a, b, rng.randint(-2, 2 * W)))
elif kind == "tiny":
    for _ in range(n):
        a, b = rule(1000)
        rules.append((a, b, rng.randint(0, 1000)))
elif kind == "circle":
    radius = min(W, 700000)
    for _ in range(n):
        t = rng.random() * 6.283185307
        a, b = round(1000 * math.cos(t)), round(1000 * math.sin(t))
        rules.append((a, b, clamp(int(radius * math.hypot(a, b)))))
elif kind == "far":
    for _ in range(n):
        a, b = rule(1000)
        rules.append((a, b, rng.randint(C // 2, C)))
elif kind == "shallow":
    for i in range(n):
        d = rng.randint(900, 1000)
        rules.append((rng.randint(-3, 3), rng.choice([-d, d]), rng.randint(C // 2, C)))
elif kind == "open":
    rules = [(rng.choice([1, 0]), 1, C)] * n
elif kind == "empty":
    rules = [(1, 1, -1), (-1, -1, -1)]
    for _ in range(n - 2):
        a, b = rule(20)
        rules.append((a, b, rng.randint(0, C)))
    rules = rules[:n]
rng.shuffle(rules)
print(len(rules), W)
for a, b, c in rules:
    print(a, b, c)

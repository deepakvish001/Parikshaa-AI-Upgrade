import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
birds = []
if kind == "random":
    for _ in range(n):
        birds.append((rng.randint(-top, top), rng.randint(-top, top), rng.randint(0, top)))
elif kind == "close":
    cx, cy = rng.randint(-top, top) // 2, rng.randint(-top, top) // 2
    w = max(1, top // 5)
    for _ in range(n):
        birds.append((cx + rng.randint(-w, w), cy + rng.randint(-w, w), rng.randint(top // 2, top)))
elif kind == "same":
    one = (rng.randint(-top, top), rng.randint(-top, top), rng.randint(0, top))
    birds = [one] * n
elif kind == "outlier":
    cx, cy = -(top // 2), -(top // 3)
    d = max(1, top // 2)
    birds = [(cx, cy, d)] * (n - 1) + [(top, top, rng.randint(0, 1))]
    rng.shuffle(birds)
elif kind == "twofar":
    for i in range(n):
        birds.append((-top, -top, top) if i < n // 2 else (top, top, top))
elif kind == "negative":
    for _ in range(n):
        birds.append((-top + rng.randint(0, top // 4), -top + rng.randint(0, top // 4), top - rng.randint(0, top // 8)))
elif kind == "zero":
    spots2 = [(rng.randint(-top, top), rng.randint(-top, top)) for _ in range(2)]
    for i in range(n):
        p = spots2[1] if i == 0 else spots2[0]
        birds.append((p[0], p[1], 0))
    rng.shuffle(birds)
elif kind == "huge":
    for i in range(n):
        birds.append((rng.randint(-3, 3), rng.randint(-3, 3), max(0, top - rng.randint(0, 5))))
elif kind == "touch":
    d = top // 2
    for i in range(n):
        birds.append((-d + rng.randint(0, 1), 0, d) if i % 2 else (d + rng.randint(0, 1), 0, d))
print(n)
for b in birds:
    print(*b)

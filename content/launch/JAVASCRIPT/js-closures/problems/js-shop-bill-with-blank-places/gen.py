import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
made = [None]

def value():
    if kind == "zero":
        return rng.choice([0, 0, 1])
    return rng.randint(-1000, 1000)

def size(j, n):
    while j:
        parent, preset = made[j]
        holes = preset.count("_")
        n = len(preset) + max(0, n - holes)
        j = parent
    return n

for i in range(q):
    build = i != q - 1 and rng.random() < (0.45 if kind != "calls" else 0.1)
    if kind == "chain":
        j = len(made) - 1
    elif kind in ("reuse", "calls"):
        j = rng.randrange(min(len(made), 4))
    else:
        j = rng.randrange(len(made))
    k = rng.randint(0, 3 if kind != "wide" else 8)
    if build:
        items = [("_" if rng.random() < (0.8 if kind == "holes" else 0.4) else value()) for _ in range(k)]
        if size(j, 0) <= 30 and size(j, len(items)) <= 30 and size(j, 8 + len(items)) <= 40 and len(made) < 150:
            made.append((j, items))
            # keep every template small enough to be called with 8 values
            if size(len(made) - 1, 8) > 40:
                made.pop()
                j, items = 0, items
                made.append((j, items))
        else:
            j = 0
            made.append((j, items))
        print("B", j, len(items), *items)
    else:
        if size(j, k) > 40:
            j = 0
        if kind == "bare":
            k = 0
        print("C", j, k, *[value() for _ in range(k)])

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
seen = []
def add(x, y, r):
    t = (max(-1000, min(1000, x)), max(-1000, min(1000, y)), max(1, min(1000, r)))
    if t not in seen:
        seen.append(t)
tries = 0
while len(seen) < n:
    tries += 1
    i = len(seen)
    if tries > 20000:
        add(rng.randint(-1000, 1000), rng.randint(-1000, 1000), rng.randint(1, 1000))
    elif kind == "random":
        add(rng.randint(-size, size), rng.randint(-size, size), rng.randint(1, size))
    elif kind == "chain":
        step = 2000 // n
        add(-1000 + i * step, rng.randint(-1, 1), max(1, step * 2 // 3 + 1))
    elif kind == "touch":
        r = size
        add(rng.randint(-3, 3) * 2 * r, rng.choice([0, 0, 2 * r]), rng.choice([r, r, 3 * r]))
    elif kind == "nest":
        r = rng.randint(1, size)
        add(rng.choice([0, size - r, r - size]), 0, r)
    elif kind == "hub":
        dx, dy = rng.choice([(3, 4), (4, 3), (-3, 4), (-4, -3), (5, 0), (0, -5), (-5, 0), (0, 5)])
        k = rng.randint(1, max(1, size))
        add(dx * k, dy * k, 5 * k)
    elif kind == "dense":
        add(rng.randint(-size, size), rng.randint(-size, size), 700 + rng.randint(0, 100))
    elif kind == "split":
        side = -600 if i < n // 2 else 600
        add(side + rng.randint(-100, 100), rng.randint(-100, 100), rng.randint(50, 200))
    elif kind == "row":
        add(-1000 + i * 10, 0, 5)
    else:
        add(rng.randint(-20, 20), rng.randint(-20, 20), 1000 - i)
if kind == "chain" or kind == "row":
    pass
else:
    rng.shuffle(seen)
print(len(seen))
for t in seen:
    print(*t)

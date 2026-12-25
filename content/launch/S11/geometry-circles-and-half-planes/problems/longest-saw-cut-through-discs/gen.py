import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
out = []
for i in range(n):
    if kind == "random":
        y, r = rng.randint(-size, size), rng.randint(1, size)
    elif kind == "clusters":
        base = rng.choice([-9, 0, 9]) * (size // 10)
        y, r = base + rng.randint(-size // 20 - 1, size // 20 + 1), rng.randint(1, max(1, size // 10))
    elif kind == "same":
        y, r = size // 3, max(1, size // 2)
    elif kind == "nested":
        y, r = 0, rng.randint(1, size)
    elif kind == "chain":
        step = 2000 // n
        y, r = -1000 + i * step, max(1, step // 2)
    elif kind == "touch":
        r = max(1, size // 8)
        y = rng.choice([-3, -1, 1, 3]) * r
    elif kind == "small_many":
        if i == 0:
            y, r = -size, size // 2
        else:
            y, r = size - rng.randint(0, 3), rng.randint(3, 6)
    else:
        y, r = rng.choice([-1000, 1000]) + rng.randint(0, 0), 1000 - rng.randint(0, 3)
    out.append((max(-1000, min(1000, y)), max(1, min(1000, r))))
print(n)
for p in out:
    print(*p)

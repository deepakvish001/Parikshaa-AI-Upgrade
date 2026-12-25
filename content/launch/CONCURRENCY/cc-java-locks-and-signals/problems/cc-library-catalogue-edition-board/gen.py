import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
big = kind in ("big", "bigrival")
def counts(size):
    hi = 10**9 if big else 9
    return [rng.choice([0, hi]) if kind == "edge" else rng.randint(hi // 2 if big else 0, hi) for _ in range(size)]
print(q)
top = 0
size = rng.randint(1, m)
for step in range(q):
    if kind != "same":
        size = m if big else rng.randint(1, m)
    if kind in ("rival", "bigrival", "stale"):
        number = min(1000, top + rng.randint(1, 3))
    elif kind == "ties":
        number = rng.randint(1, 3)
    elif kind == "down":
        number = max(1, 1000 - step - rng.randint(0, 1))
    else:
        number = min(1000, max(1, top + rng.randint(-2, 4)))
    act = {"plain": 0, "look": 1, "same": 1, "rival": 2, "bigrival": 2, "stale": 2}.get(kind, rng.randint(0, 2))
    k = 0 if act == 0 else (size if kind == "stale" else rng.randint(1, size))
    row = [number, size] + counts(size) + [k, act]
    if act == 2:
        if kind in ("rival", "bigrival"):
            other = min(1000, number + rng.randint(1, 3))
        elif kind == "stale":
            other = max(1, number - rng.randint(0, 2))
        else:
            other = max(1, min(1000, number + rng.randint(-2, 2)))
        size2 = size if kind == "same" else rng.randint(1, m)
        row += [other, size2] + counts(size2)
        top = max(top, other)
    top = max(top, number)
    print(*row)

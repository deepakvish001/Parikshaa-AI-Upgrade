import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, q, top, start, kind = A[1:6]
places = arr(m, 0, start)
events = []


def crystal(i):
    if kind == "close":
        b = rng.randint(0, top)
        return [b + rng.randint(0, 3) for _ in range(m + 1)]
    if kind == "chain":
        # oven j likes the crystals of group j and j + 1: pushes run through all ovens
        g = rng.randint(1, m)
        c = [top] * (m + 1)
        c[g] = rng.randint(0, top // 3)
        c[g % m + 1] = min(top, c[g] + rng.randint(0, top // 3))
        return c
    if kind == "rising":
        # later crystals want an oven more, so they push the old ones out
        s = min(top, top * (i + 1) // q)
        return [s] + [rng.randint(0, s // 4) for _ in range(m)]
    if kind == "same":
        return [top] + [0] * m
    if kind == "two":
        return [rng.choice([0, top]) for _ in range(m + 1)]
    return arr(m + 1, 0, top)


grow = {"places": 0.6, "same": 0.5, "late": 0.0}.get(kind, 0.3)
for i in range(q):
    if kind == "late":
        # all crystals first, then only new places
        new = i >= q // 2
    else:
        new = rng.random() < grow
    if new:
        events.append([2, rng.randint(1, m)])
    else:
        events.append([1] + crystal(i))
print(m, q)
print(*places)
for e in events:
    print(*e)

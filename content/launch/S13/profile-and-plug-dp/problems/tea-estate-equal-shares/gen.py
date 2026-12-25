import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind, top = A[1], A[2], A[3], A[4], A[5]
rocks = {"rocks": 0.15, "many": 0.35}.get(kind, 0.0)
spots = [(i, j) for i in range(n) for j in range(m)]
bed = [[rng.random() >= rocks for _ in range(m)] for _ in range(n)]
plan = {}
if kind in ("plan", "snake", "tight"):
    # grow shares of k beds; what does not fit becomes rock, so a division exists
    free = set(spots)
    number = 0
    for s in spots:
        if s not in free:
            continue
        shape = [s]
        free.discard(s)
        while len(shape) < k:
            near = [(i + a, j + b) for i, j in (shape[-1:] if kind == "snake" else shape) for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0))]
            near = [x for x in near if x in free]
            if not near:
                break
            x = rng.choice(near)
            shape.append(x)
            free.discard(x)
        if len(shape) == k:
            number += 1
            for x in shape:
                plan[x] = number
    bed = [[(i, j) in plan for j in range(m)] for i in range(n)]
elif kind != "odd":
    # take away beds until their number is a multiple of k
    beds = [(i, j) for i, j in spots if bed[i][j]]
    rng.shuffle(beds)
    for i, j in beds[:len(beds) % k]:
        bed[i][j] = False


def price(u, v):
    if kind == "same":
        return top
    if kind == "zero":
        return rng.choice([0, 0, 0, top])
    if kind in ("plan", "snake"):
        return rng.randint(0, top // 4) if plan.get(u) != plan.get(v) else rng.randint(top // 2, top)
    return rng.randint(0, top)


print(n, m, k)
for row in bed:
    print("".join("." if x else "#" for x in row))
if m > 1:
    for i in range(n):
        print(*[price((i, j), (i, j + 1)) for j in range(m - 1)])
for i in range(n - 1):
    print(*[price((i, j), (i + 1, j)) for j in range(m)])

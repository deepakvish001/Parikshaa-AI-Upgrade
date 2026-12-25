import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
LIMIT = 2 * 10**9
rows = [None, [0, 0]]
level = [(1, 0)]
depth = 0
while len(rows) - 1 < n:
    base = level[0][1]
    slots = [(x, s, 2 * (p - base) + s) for x, p in level for s in (0, 1)]
    left_over = n - (len(rows) - 1)
    if kind == "random":
        pick = sorted(rng.sample(range(len(slots)), rng.randint(1, min(len(slots), 1 + rng.randint(0, 5)))))
    elif kind == "bushy":
        pick = sorted(rng.sample(range(len(slots)), max(1, (2 * len(slots)) // 3)))
    elif kind == "full":
        pick = list(range(len(slots)))
    elif kind == "left":
        pick = [0]
    elif kind == "right":
        pick = [len(slots) - 1]
    elif kind == "path":
        pick = [rng.randrange(len(slots))]
    elif kind == "narrow":
        pick = [0, 1] if len(level) == 1 else [1, 2]
    elif kind == "ends":
        pick = [0, len(slots) - 1]
    elif kind == "fork":
        pick = [0, 1] if left_over <= 2 else [rng.randrange(len(slots))]
    else:
        pick = [1, 2] if len(level) == 2 else [0, 1]
        if depth > 80 and len(level) == 2:
            pick = [1, 2]
    chosen = []
    for i in pick:
        if not chosen or slots[i][2] - slots[chosen[0]][2] < LIMIT:
            chosen.append(i)
    below = []
    for i in chosen[:left_over]:
        x, s, p = slots[i]
        rows.append([0, 0])
        rows[x][s] = len(rows) - 1
        below.append((len(rows) - 1, p))
    level = below
    depth += 1
print(n)
for r in rows[1:]:
    print(*r)

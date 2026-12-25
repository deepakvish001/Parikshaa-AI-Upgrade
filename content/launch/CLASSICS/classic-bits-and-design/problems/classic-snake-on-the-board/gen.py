import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, R, C, f, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]

def snake_path(count):
    cells = []
    for r in range(R):
        for c in (range(C) if r % 2 == 0 else range(C - 1, -1, -1)):
            cells.append((r, c))
            if len(cells) == count:
                return cells
    return cells

def letters(cells):
    out = []
    for (r, c), (x, y) in zip(cells, cells[1:]):
        out.append("D" if x > r else "U" if x < r else "R" if y > c else "L")
    return "".join(out)

if kind == "random":
    food = [(rng.randrange(R), rng.randrange(C)) for _ in range(f)]
    moves = "".join(rng.choice("UDLR") for _ in range(m))
elif kind == "safe":
    at = (0, 0)
    food, moves, body = [], "", [(0, 0)]
    for _ in range(m):
        options = []
        for d, dr, dc in (("U", -1, 0), ("D", 1, 0), ("L", 0, -1), ("R", 0, 1)):
            x, y = at[0] + dr, at[1] + dc
            if 0 <= x < R and 0 <= y < C and (x, y) not in body[1:]:
                options.append((d, (x, y)))
        if not options:
            moves += rng.choice("UDLR")
            continue
        d, at = rng.choice(options)
        moves += d
        if len(food) < f and rng.random() < 0.5:
            food.append(at)
            body = body + [at]
        else:
            body = body[1:] + [at]
    f = len(food)
elif kind == "loop":
    start = [(0, c) for c in range(C)]
    ring = start + [(1, c) for c in range(C - 1, -1, -1)]
    food = ring[1:f + 1]
    walk = [ring[i % len(ring)] for i in range(m + 1)]
    moves = letters(walk)
else:
    path = snake_path(m + 1)
    food = path[1:f + 1]
    moves = letters(path)
    if kind == "wall":
        moves = moves + "DDDD"
food = food[:f]
print(R, C, len(food), len(moves))
for r, c in food:
    print(r, c)
print(moves)

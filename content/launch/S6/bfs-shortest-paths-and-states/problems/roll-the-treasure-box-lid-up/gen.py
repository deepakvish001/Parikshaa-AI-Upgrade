import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed r c kind. Kinds: random, open, snake; sidegoal, revisit, axis, spill are floors
# searched so that one particular wrong rule gives another answer than the right one.


def rolls(g, rule):
    r, c = len(g), len(g[0])
    steps = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    start = next((i, j) for i in range(r) for j in range(c) if g[i][j] == "S")
    s = (start[0], start[1], 0)
    seen, todo = {s[:2] if rule == "revisit" else s}, [(s, 0)]
    for (i, j, lid), d in todo:
        if g[i][j] == "T" and (lid == 0 or rule == "sidegoal"):
            return d
        for k, (di, dj) in enumerate(steps):
            x, y = i + di, j + dj
            if not (0 <= x < r and 0 <= y < c) or g[x][y] == "#":
                continue
            if rule == "axis":
                side = 1 + k % 2
                new = side if lid == 0 else 0 if lid == side else lid
            elif lid == 5:
                new = (k + 2) % 4 + 1
            elif lid == k + 1:
                if rule != "spill":
                    continue
                new = 5
            else:
                new = k + 1 if lid == 0 else 0 if lid == (k + 2) % 4 + 1 else lid
            key = (x, y) if rule == "revisit" else (x, y, new)
            if key not in seen:
                seen.add(key)
                todo.append(((x, y, new), d + 1))
    return -1


r, c, kind = A[1], A[2], A[3]
if kind in ("sidegoal", "revisit", "axis", "spill"):
    while True:
        wall = rng.choice([0.2, 0.25, 0.3])
        g = [["#" if rng.random() < wall else "." for _ in range(c)] for _ in range(r)]
        a, b = rng.sample(range(r * c), 2)
        g[a // c][a % c] = "S"
        g[b // c][b % c] = "T"
        right = rolls(g, "")
        if right > (r + c) // 2 and rolls(g, kind) != right:
            break
elif kind == "snake":
    g = [["."] * c for _ in range(r)]
    for k, i in enumerate(range(3, r - 3, 4)):
        g[i] = ["#"] * c
        for j in range(3):
            g[i][c - 1 - j if k % 2 == 0 else j] = "."
    g[0][0] = "S"
    g[r - 1][c - 1] = "T"
else:
    wall = 0.15 if kind == "random" else 0.0
    g = [["#" if rng.random() < wall else "." for _ in range(c)] for _ in range(r)]
    a, b = rng.sample(range(r * c), 2)
    g[a // c][a % c] = "S"
    g[b // c][b % c] = "T"
print(r, c)
for row in g:
    print("".join(row))

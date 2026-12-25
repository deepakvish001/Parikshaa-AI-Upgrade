import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed r c kind
# kind: random | marks (denser walls and marks) | snake (one long corridor)
#       revisit | jump | sticky | corner : random boards, redrawn until the named mistake
#       (one visit per square / horse needs a free square beside it / a mark's style is optional /
#       no diagonal step past a wall corner) gives a different answer
def solve(g, flaw=""):
    r, c = len(g), len(g[0])
    steps = [[(1, 0), (-1, 0), (0, 1), (0, -1)], [(1, 1), (1, -1), (-1, 1), (-1, -1)],
             [(2, 1), (2, -1), (-2, 1), (-2, -1), (1, 2), (1, -2), (-1, 2), (-1, -2)]]
    start = next((i, j, 0) for i in range(r) for j in range(c) if g[i][j] == "S")
    d = {start: 0}
    cells = {start[:2]}
    queue = [start]
    for i, j, s in queue:
        if g[i][j] == "T":
            return d[i, j, s]
        for di, dj in steps[s]:
            x, y = i + di, j + dj
            if not (0 <= x < r and 0 <= y < c) or g[x][y] == "#":
                continue
            if flaw == "jump" and s == 2 and g[i + (di // 2 if abs(di) == 2 else 0)][j + (dj // 2 if abs(dj) == 2 else 0)] == "#":
                continue
            if flaw == "corner" and s == 1 and (g[i][y] == "#" or g[x][j] == "#"):
                continue
            mark = g[x][y]
            styles = ["WDH".index(mark) if mark in "WDH" else s]
            if flaw == "sticky" and mark in "WDH":
                styles.append(s)
            for t in styles:
                if (x, y, t) in d or (flaw == "revisit" and (x, y) in cells):
                    continue
                d[x, y, t] = d[i, j, s] + 1
                cells.add((x, y))
                queue.append((x, y, t))
    return -1


r, c, kind = A[1], A[2], A[3]
if kind in ("revisit", "jump", "sticky", "corner"):
    wall, mark = {"revisit": (0.2, 0.15), "jump": (0.35, 0.15), "sticky": (0.1, 0.35), "corner": (0.35, 0.2)}[kind]
    while True:
        g = [["#" if x < wall else rng.choice("WDH") if x < wall + mark else "." for x in (rng.random() for _ in range(c))] for _ in range(r)]
        g[0][0], g[r - 1][c - 1] = "S", "T"
        good = solve(g)
        if good >= 0 and solve(g, kind) != good:
            break
elif kind == "snake":
    g = [["."] * c for _ in range(r)]
    for i in range(1, r, 2):
        g[i] = ["#"] * c
        g[i][c - 1 if i % 4 == 1 else 0] = "."
    g[0][0] = "S"
    last = r - 1 if r % 2 == 1 else r - 2
    g[last][c - 1 if last % 4 == 0 else 0] = "T"
else:
    wall, mark = (0.2, 0.15) if kind == "random" else (0.35, 0.3)
    g = []
    for i in range(r):
        row = []
        for j in range(c):
            x = rng.random()
            row.append("#" if x < wall else rng.choice("WDH") if x < wall + mark else ".")
        g.append(row)
    a, b = rng.sample(range(r * c), 2)
    g[a // c][a % c] = "S"
    g[b // c][b % c] = "T"
print(r, c)
for row in g:
    print("".join(row))

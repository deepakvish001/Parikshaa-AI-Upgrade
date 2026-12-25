import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, r, c, k = A[1], A[2], A[3], A[4]
letters = "abcdef"[:k]
if kind == "pingpong":
    r = 1
    right = ["a", "B", "c", "D", "e", "F"]
    left = ["A", "b", "C", "d", "E", "f"]
    def side(items):
        cells = []
        used = [ch for ch in items if ch.lower() in letters]
        room = (c - 1) // 2
        gap = max(0, room // max(1, len(used)) - 1)
        for ch in used:
            cells += ["."] * gap + [ch]
        return cells[:room]
    row = side(left)[::-1] + ["@"] + side(right)
    g = [row + ["."] * (c - len(row))]
    c = len(g[0])
else:
    g = [["."] * c for _ in range(r)]
    wall = {"random": 0.25, "open": 0.0, "doors": 0.2, "sealed": 0.2, "corner": 0.0}.get(kind, 0.1)
    if kind in ("maze", "snake"):
        if kind == "snake":
            for y in range(1, r, 2):
                for x in range(c):
                    g[y][x] = "#"
                g[y][c - 1 if y % 4 == 1 else 0] = "."
        else:
            g = [["#"] * c for _ in range(r)]
            stack = [(0, 0)]
            g[0][0] = "."
            while stack:
                y, x = stack[-1]
                ways = [(dy, dx) for dy, dx in ((0, 2), (2, 0), (0, -2), (-2, 0))
                        if 0 <= y + dy < r and 0 <= x + dx < c and g[y + dy][x + dx] == "#"]
                if not ways:
                    stack.pop()
                    continue
                dy, dx = rng.choice(ways)
                g[y + dy // 2][x + dx // 2] = "."
                g[y + dy][x + dx] = "."
                stack.append((y + dy, x + dx))
            for _ in range(r * c // 40):
                g[rng.randrange(r)][rng.randrange(c)] = "."
    else:
        for y in range(r):
            for x in range(c):
                if rng.random() < wall:
                    g[y][x] = "#"
    free = [(y, x) for y in range(r) for x in range(c) if g[y][x] == "."]
    if len(free) < k + 1:
        free = [(y, x) for y in range(r) for x in range(c)]
    if kind == "corner":
        spots = [(0, 0), (r - 1, c - 1), (0, c - 1), (r - 1, 0), (0, c // 2), (r - 1, c // 2), (r // 2, 0)]
        spots = list(dict.fromkeys(spots))
    else:
        spots = rng.sample(free, k + 1)
    spots = spots[:k + 1]
    letters = letters[:len(spots) - 1]
    for (y, x), ch in zip(spots, "@" + letters):
        g[y][x] = ch
    share = {"doors": 0.25, "random": 0.08, "maze": 0.05, "snake": 0.01, "sealed": 0.05}.get(kind, 0.0)
    if letters:
        for y in range(r):
            for x in range(c):
                if g[y][x] == "." and rng.random() < share:
                    g[y][x] = rng.choice(letters).upper()
    if kind == "sealed" and letters:
        y, x = spots[1]
        for a, b in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= a < r and 0 <= b < c and g[a][b] not in "@" + letters:
                g[a][b] = "#"
print(r, c)
for row in g:
    print("".join(row))

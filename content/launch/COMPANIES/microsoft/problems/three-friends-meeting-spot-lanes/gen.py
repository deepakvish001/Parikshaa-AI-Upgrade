import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, kind = A[1], A[2], A[3]
speed = [rng.randint(1, 4) for _ in range(3)]
g = [["."] * cols for _ in range(rows)]
def sprinkle(ch, p):
    for r in range(rows):
        for c in range(cols):
            if rng.random() < p:
                g[r][c] = ch
spots = None
if kind == "random":
    sprinkle("#", 0.2)
    sprinkle("-", 0.2)
elif kind == "walls":
    sprinkle("#", 0.45)
elif kind == "lanes":
    sprinkle("-", 0.55)
    sprinkle("#", 0.1)
elif kind == "open":
    speed = [1, rng.randint(2, 10), rng.randint(2, 10)]
elif kind == "walk":
    speed = [1, 1, 1]
    sprinkle("-", 0.3)
    sprinkle("#", 0.15)
elif kind == "snake":
    speed = [1, 3, 10]
    for r in range(1, rows, 2):
        for c in range(cols):
            g[r][c] = "#"
        g[r][cols - 1 if r % 4 == 1 else 0] = "."
    spots = [(0, 0), (rows - 1 if rows % 2 else rows - 2, cols - 1), (0, 1)]
elif kind == "split":
    for r in range(rows):
        g[r][cols // 2] = "#"
    spots = [(0, 0), (rows - 1, cols - 1), (rows - 1, 0)]
elif kind == "corners":
    speed = [1, 1, 10]
    spots = [(0, 0), (0, cols - 1), (rows - 1, 0)]
elif kind == "fast":
    speed = [10, 10, 10]
if spots is None:
    spots = [divmod(x, cols) for x in rng.sample(range(rows * cols), 3)]
for name, (r, c) in zip("ABC", spots):
    g[r][c] = name
print(rows, cols)
print(*speed)
for row in g:
    print("".join(row))

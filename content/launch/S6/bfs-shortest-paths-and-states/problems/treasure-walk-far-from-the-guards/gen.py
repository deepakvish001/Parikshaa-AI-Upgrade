import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, s, kind = A[1], A[2], A[3], A[4]
if kind == "open":
    g = [["."] * c for _ in range(r)]
    g[0][c - 1] = "G"
else:
    wall = 0.25 if kind == "random" else 0.1
    g = [["#" if rng.random() < wall else "." for _ in range(c)] for _ in range(r)]
    posts = rng.randint(1, max(1, r * c // 12)) if kind == "random" else 3
    for _ in range(posts):
        g[rng.randrange(r)][rng.randrange(c)] = "G"
    if g[0][0] == "#":
        g[0][0] = "."
    if g[r - 1][c - 1] == "#":
        g[r - 1][c - 1] = "."
if not any("G" in row for row in g):
    g[0][0] = "G"
print(r, c, s)
for row in g:
    print("".join(row))

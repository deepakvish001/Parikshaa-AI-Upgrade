import sys

# Plainly correct: move pebbles 1 row at a time. In each round, any pebble with an
# empty cell right below it moves down by 1. Stop when a round moves nothing.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [list(data[2 + r]) for r in range(n)]
moved = True
while moved:
    moved = False
    for r in range(n - 2, -1, -1):
        for c in range(m):
            if g[r][c] == "*" and g[r + 1][c] == ".":
                g[r][c], g[r + 1][c] = ".", "*"
                moved = True
print("\n".join("".join(row) for row in g))

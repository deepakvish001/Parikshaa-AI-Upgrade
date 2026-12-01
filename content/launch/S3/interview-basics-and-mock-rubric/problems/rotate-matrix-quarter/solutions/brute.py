import sys

# Plainly correct: do every command literally, cell by cell, on small tests.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
g = [list(r) for r in data[3:3 + n]]
for c in data[3 + n]:
    rows, cols = len(g), len(g[0])
    if c == "R":
        # new[i][j] = old[rows - 1 - j][i]
        g = [[g[rows - 1 - j][i] for j in range(rows)] for i in range(cols)]
    else:
        # new[i][j] = old[j][cols - 1 - i]
        g = [[g[j][cols - 1 - i] for j in range(rows)] for i in range(cols)]
print("\n".join("".join(r) for r in g))

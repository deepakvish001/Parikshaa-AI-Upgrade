import sys

# Updates the grid in place with plain 0/1 values. Houses later in the night read the
# neighbours that were already changed tonight, so they react to tomorrow's lamps.
data = sys.stdin.read().split()
n, m, t = int(data[0]), int(data[1]), int(data[2])
g = [[int(ch) for ch in data[3 + i]] for i in range(n)]
for _ in range(t):
    for i in range(n):
        for j in range(m):
            lit = 0
            for a in range(max(0, i - 1), min(n, i + 2)):
                for b in range(max(0, j - 1), min(m, j + 2)):
                    if (a, b) != (i, j):
                        lit += g[a][b]
            if g[i][j] == 1:
                g[i][j] = 1 if 2 <= lit <= 4 else 0
            else:
                g[i][j] = 1 if lit == 3 else 0
print("\n".join("".join(map(str, row)) for row in g))

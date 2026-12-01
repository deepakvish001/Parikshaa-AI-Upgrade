import sys

# Plainly correct: every night, build a brand-new grid from a frozen copy of the old one.
# No bit tricks: the old grid is never written during the night.
data = sys.stdin.read().split()
n, m, t = int(data[0]), int(data[1]), int(data[2])
g = [[int(ch) for ch in data[3 + i]] for i in range(n)]
for _ in range(t):
    new = [[0] * m for _ in range(n)]
    for i in range(n):
        for j in range(m):
            lit = 0
            for di in (-1, 0, 1):
                for dj in (-1, 0, 1):
                    if di == 0 and dj == 0:
                        continue
                    a, b = i + di, j + dj
                    if 0 <= a < n and 0 <= b < m:
                        lit += g[a][b]
            if g[i][j] == 1:
                new[i][j] = 1 if lit in (2, 3, 4) else 0
            else:
                new[i][j] = 1 if lit == 3 else 0
    g = new
print("\n".join("".join(map(str, row)) for row in g))

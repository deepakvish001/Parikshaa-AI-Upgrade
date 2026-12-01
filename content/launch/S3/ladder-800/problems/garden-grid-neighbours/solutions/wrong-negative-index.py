import sys

# Checks only the upper side of each index: "r < n and c < m". For a pot in row 0, the
# neighbour row is -1, and in Python g[-1] is the LAST row of the grid: no error, just a
# comparison with a pot that is far away.
DIRS = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    g = [data[pos + 2 + k] for k in range(n)]
    pos += 2 + n
    count = 0
    for i in range(n):
        for j in range(m):
            ok = True
            for di, dj in DIRS:
                r, c = i + di, j + dj
                if r < n and c < m and g[r][c] >= g[i][j]:
                    ok = False
            if ok:
                count += 1
    out.append(str(count))
sys.stdout.write("\n".join(out) + "\n")

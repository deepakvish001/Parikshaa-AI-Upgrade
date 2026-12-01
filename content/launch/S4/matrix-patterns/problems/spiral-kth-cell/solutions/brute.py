import sys

# Plainly correct, a different idea: drive the tractor cell by cell with a direction
# (right, down, left, up) and a "done" mark. Turn clockwise when the next cell is outside
# the field or already done. Stop at step k, or after all n * m cells.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
done = [[False] * m for _ in range(n)]
dr, dc = [0, 1, 0, -1], [1, 0, -1, 0]
r, c, d = 0, 0, 0
ans = -1
for step in range(1, n * m + 1):
    done[r][c] = True
    if step == k:
        ans = g[r][c]
        break
    nr, nc = r + dr[d], c + dc[d]
    if not (0 <= nr < n and 0 <= nc < m) or done[nr][nc]:
        d = (d + 1) % 4
        nr, nc = r + dr[d], c + dc[d]
    r, c = nr, nc
print(ans)

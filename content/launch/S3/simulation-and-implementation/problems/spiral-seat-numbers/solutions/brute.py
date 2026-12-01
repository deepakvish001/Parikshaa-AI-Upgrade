import sys

# Plainly correct for small halls: walk the spiral seat by seat, exactly as the
# statement says (right, down, left, up, turning when the next seat is outside the
# hall or already numbered), and write every number into a grid.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
num = [[0] * m for _ in range(n)]
where = [None] * (n * m + 1)
r, c, dr, dc = 0, 0, 0, 1
for k in range(1, n * m + 1):
    num[r][c] = k
    where[k] = (r + 1, c + 1)
    nr, nc = r + dr, c + dc
    if not (0 <= nr < n and 0 <= nc < m and num[nr][nc] == 0):
        dr, dc = dc, -dr  # turn clockwise
        nr, nc = r + dr, c + dc
    r, c = nr, nc
lines = []
pos = 3
for _ in range(q):
    if data[pos] == "P":
        lines.append(str(num[int(data[pos + 1]) - 1][int(data[pos + 2]) - 1]))
        pos += 3
    else:
        lines.append("%d %d" % where[int(data[pos + 1])])
        pos += 2
print("\n".join(lines))

import sys

# Wrong (too slow): walks the whole row or column again for every query.
# A 1 x 200000 grid with 50000 row queries is 10^10 additions.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
grid = []
pos = 2
for i in range(n):
    grid.append([int(x) for x in data[pos:pos + m]])
    pos += m
q = int(data[pos])
pos += 1
out = []
for _ in range(q):
    kind, idx = data[pos], int(data[pos + 1])
    pos += 2
    total = 0
    if kind == b"R":
        for j in range(m):
            total += grid[idx - 1][j]
    else:
        for i in range(n):
            total += grid[i][idx - 1]
    out.append(str(total))
sys.stdout.write("\n".join(out) + "\n")

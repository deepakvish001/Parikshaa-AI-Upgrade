import sys

# Bug: counts the cells that cost strictly less than x. A tent whose price equals the budget
# is affordable too, so every cell with g[i][j] == x is missed.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
out = []
pos = 3 + n * m
for _ in range(q):
    x = int(data[pos])
    pos += 1
    j = 0
    c = 0
    for i in range(n - 1, -1, -1):
        row = g[i]
        while j < m and row[j] < x:
            j += 1
        c += j
    out.append(c)
sys.stdout.write("\n".join(map(str, out)) + "\n")

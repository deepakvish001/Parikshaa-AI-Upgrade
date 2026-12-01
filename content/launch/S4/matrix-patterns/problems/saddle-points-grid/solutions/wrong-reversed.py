import sys

# Bug: swaps the 2 rules. It looks for a stall that is the HIGHEST in its lane and the LOWEST in
# its column, which is a different stall (or none) in most grids.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(v) for v in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
row_max = [max(row) for row in g]
col_min = [min(g[i][j] for i in range(n)) for j in range(m)]
out = []
for i in range(n):
    for j in range(m):
        if g[i][j] == row_max[i] and g[i][j] == col_min[j]:
            out.append(f"{i + 1} {j + 1}")
if not out:
    out.append("NONE")
sys.stdout.write("\n".join(out) + "\n")

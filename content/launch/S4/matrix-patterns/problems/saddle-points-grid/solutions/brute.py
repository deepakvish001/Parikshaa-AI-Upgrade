import sys

# Plainly correct: for every stall, look at its whole lane and its whole column again.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(v) for v in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
out = []
for i in range(n):
    for j in range(m):
        v = g[i][j]
        lowest_in_lane = all(g[i][k] >= v for k in range(m))
        highest_in_column = all(g[k][j] <= v for k in range(n))
        if lowest_in_lane and highest_in_column:
            out.append(f"{i + 1} {j + 1}")
print("\n".join(out) if out else "NONE")

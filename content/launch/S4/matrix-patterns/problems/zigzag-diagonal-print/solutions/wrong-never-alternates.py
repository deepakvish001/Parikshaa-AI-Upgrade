import sys

# Mistake: walks every diagonal up-right (from its lowest cell), never switching to down-left,
# so every odd diagonal is printed in the reverse order.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
lines = []
for d in range(n + m - 1):
    line = []
    i = min(d, n - 1)
    j = d - i
    while i >= 0 and j < m:
        line.append(g[i][j])
        i -= 1
        j += 1
    lines.append(" ".join(map(str, line)))
sys.stdout.write("\n".join(lines) + "\n")

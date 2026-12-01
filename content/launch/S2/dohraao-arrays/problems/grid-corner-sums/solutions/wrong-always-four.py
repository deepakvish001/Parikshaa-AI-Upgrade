import sys

# Wrong: always adds four cells. In a 1 x m row the two ends are added twice each, in an n x 1 column
# too, and a 1 x 1 grid adds its only cell four times.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    g = []
    for r in range(n):
        g.append([int(x) for x in data[pos:pos + m]])
        pos += m
    out.append(str(g[0][0] + g[0][m - 1] + g[n - 1][0] + g[n - 1][m - 1]))
sys.stdout.write("\n".join(out) + "\n")

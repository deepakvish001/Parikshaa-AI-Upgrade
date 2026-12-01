import sys

# WRONG: lets cars pass on yellow, as many drivers do. The statement says yellow means stop.
data = sys.stdin.buffer.read().split()
g, y, r, q = int(data[0]), int(data[1]), int(data[2]), int(data[3])
cycle = g + y + r
out = []
for j in range(q):
    p = int(data[4 + j]) % cycle
    out.append("0" if p < g + y else str(cycle - p))
sys.stdout.write("\n".join(out) + "\n")

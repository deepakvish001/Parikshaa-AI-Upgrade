import sys

# Mistake: reads the pattern as a plain unsigned number and forgets that the top bit is the sign.
# 8 200 prints 200 instead of -56. The flipped value is right.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(q):
    w, u = int(data[1 + 2 * t]), int(data[2 + 2 * t])
    full = (1 << w) - 1
    out.append(f"{u} {u ^ full}")
sys.stdout.write("\n".join(out) + "\n")

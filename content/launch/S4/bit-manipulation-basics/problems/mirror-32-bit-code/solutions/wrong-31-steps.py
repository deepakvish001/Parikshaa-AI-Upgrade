import sys

# Mistake: the loop runs 31 times instead of 32. Bit i lands at 30 - i instead of 31 - i, and
# bit 31 of the code is never read.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(1, q + 1):
    x = int(data[t])
    y = 0
    for i in range(31):
        y = (y << 1) | ((x >> i) & 1)
    out.append(str(y))
sys.stdout.write("\n".join(out) + "\n")

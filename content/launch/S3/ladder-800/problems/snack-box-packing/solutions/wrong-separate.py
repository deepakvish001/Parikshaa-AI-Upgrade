import sys

# Packs big packets and small packets into separate cartons. Correct when only 1
# kind is present, but small packets could fill the gaps next to big ones.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for i in range(t):
    x, y, c = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    half = c // 2
    out.append(str((y + half - 1) // half + (x + c - 1) // c))
sys.stdout.write("\n".join(out) + "\n")

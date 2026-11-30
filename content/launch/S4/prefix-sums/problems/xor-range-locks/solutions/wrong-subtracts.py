import sys

# Bug: builds the prefix XOR correctly, but answers like a range SUM: px[r] - px[l - 1].
# Subtraction does not undo XOR, so the answer is wrong (it can even be negative).
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
px = [0] * (n + 1)
for i in range(1, n + 1):
    px[i] = px[i - 1] ^ a[i - 1]
out = []
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    out.append(px[r] - px[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")

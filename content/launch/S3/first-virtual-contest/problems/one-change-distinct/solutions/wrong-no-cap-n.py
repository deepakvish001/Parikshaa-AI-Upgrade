import sys

# Caps the answer by m but forgets that with no repeat (d = n) every bangle already
# shows a different design: swapping 1 of them can never add a design.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    d = len(set(data[pos + 2:pos + 2 + n]))
    pos += 2 + n
    out.append(str(min(d + 1, m)))
print("\n".join(out))

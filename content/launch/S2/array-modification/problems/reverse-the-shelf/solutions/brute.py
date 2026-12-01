import sys

# Brute force: build a reversed copy with a backwards loop, then copy it back box by box.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    b = []
    i = n - 1
    while i >= 0:
        b.append(a[i])
        i -= 1
    for j in range(n):
        a[j] = b[j]
    lines.append(" ".join(a))
print("\n".join(lines))

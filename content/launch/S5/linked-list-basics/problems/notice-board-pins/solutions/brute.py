import sys

# Brute force: keep the notices in a Python list in pinned order and print it backwards.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    out.append(" ".join(reversed(a)))
print("\n".join(out))

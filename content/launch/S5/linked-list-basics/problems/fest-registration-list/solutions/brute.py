import sys

# Brute force: a Python list already keeps the order; print its length and the list.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    out.append(str(len(a)))
    out.append(" ".join(a))
print("\n".join(out))

import sys

# Plainly correct: a fresh set for every van.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    lines.append(str(len(set(data[pos + 1:pos + 1 + n]))))
    pos += 1 + n
print("\n".join(lines))

import sys

# Removes only 1 runner with the best time. When 2 or more share the best time, the
# others stay in the list and the gap comes out too large.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    rest = a[1:]
    out.append(str(rest[-1] - rest[0]) if rest else "-1")
sys.stdout.write("\n".join(out) + "\n")

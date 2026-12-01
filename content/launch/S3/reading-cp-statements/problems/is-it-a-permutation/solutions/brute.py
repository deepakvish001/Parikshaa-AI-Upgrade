import sys

# Plainly correct: sort each list and compare it with 1, 2, ..., n.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append("YES" if sorted(a) == list(range(1, n + 1)) else "NO")
print("\n".join(out))

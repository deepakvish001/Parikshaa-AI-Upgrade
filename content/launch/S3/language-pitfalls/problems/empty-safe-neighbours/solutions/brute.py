import sys

# Plainly correct: for each list, compare every pair of positions (i, j) and keep
# |a[j] - a[i]| only when j = i + 1. An empty or 1-value list has no such pair, so 0.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
lines = []
for _ in range(q):
    k = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + k]]
    pos += 1 + k
    gaps = [abs(a[j] - a[i]) for i in range(k) for j in range(k) if j == i + 1]
    lines.append(str(max(gaps) if gaps else 0))
print("\n".join(lines))

import sys

# Plainly correct: look at every pair of neighbours with zip, which makes no pair at all
# when a sheet has 0 or 1 readings.
data = sys.stdin.read().split()
q = int(data[0])
p = 1
lines = []
for _ in range(q):
    k = int(data[p])
    a = [int(t) for t in data[p + 1:p + 1 + k]]
    p += 1 + k
    lines.append(str(sum(1 for x, y in zip(a, a[1:]) if x < y)))
print("\n".join(lines))

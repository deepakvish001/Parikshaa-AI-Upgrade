import sys

# Plainly correct: for every query, look at every amount and count those with l <= v <= r.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
vals = [int(v) for v in data[2:2 + n]]
lines = []
for j in range(q):
    l, r = int(data[2 + n + 2 * j]), int(data[3 + n + 2 * j])
    lines.append(str(sum(1 for v in vals if l <= v <= r)))
print("\n".join(lines))

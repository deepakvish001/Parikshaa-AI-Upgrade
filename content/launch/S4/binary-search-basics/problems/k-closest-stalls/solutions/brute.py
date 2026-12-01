import sys

# Plainly correct: for each visitor, sort all stalls by (distance, position), take the first k, and print
# them sorted by position.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for t in range(q):
    x, k = int(data[2 + n + 2 * t]), int(data[3 + n + 2 * t])
    near = sorted(a, key=lambda p: (abs(p - x), p))[:k]
    out.append(" ".join(map(str, sorted(near))))
print("\n".join(out))

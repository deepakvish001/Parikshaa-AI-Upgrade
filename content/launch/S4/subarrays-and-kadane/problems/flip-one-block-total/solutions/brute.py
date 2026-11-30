import sys

# Plainly correct: try flipping nothing, then every block l..r; flipping a block with sum s
# turns the total into total - 2 * s.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = sum(a)
best = total
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        best = max(best, total - 2 * s)
print(best)

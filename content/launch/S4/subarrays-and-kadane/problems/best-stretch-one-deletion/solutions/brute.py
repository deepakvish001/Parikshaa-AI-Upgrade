import sys

# Plainly correct: try every block l..r. Its best total is its sum, or its sum minus its
# smallest score when the block has at least 2 songs and that score is negative.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
for l in range(n):
    s = 0
    low = None
    for r in range(l, n):
        s += a[r]
        low = a[r] if low is None else min(low, a[r])
        cand = s
        if r > l and low < 0:
            cand = s - low
        if best is None or cand > best:
            best = cand
print(best)

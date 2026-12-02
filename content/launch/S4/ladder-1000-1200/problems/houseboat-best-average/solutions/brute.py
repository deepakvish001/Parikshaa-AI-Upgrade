import sys

# Plainly correct: try every stretch of at least k days, take its average rounded down
# (Python's // rounds down, also for negative totals) and keep the largest.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
P = [0]
for x in p:
    P.append(P[-1] + x)
best = None
for l in range(n):
    for r in range(l + k, n + 1):
        avg = (P[r] - P[l]) // (r - l)
        if best is None or avg > best:
            best = avg
print(best)

import sys

# Plainly correct: try every pair i < j and keep the smallest (difference, sum, first weight).
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
best = None
for i in range(n):
    for j in range(i + 1, n):
        key = (abs(a[i] + a[j] - t), a[i] + a[j], a[i], a[j])
        if best is None or key < best:
            best = key
print(best[0], best[2], best[3])

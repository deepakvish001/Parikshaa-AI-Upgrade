import sys

# Mistake: "the list is sorted, so the best pair must be neighbours". Only checks a[i] + a[i + 1],
# but the closest sum to T often uses a light sack and a heavy one far apart.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
best = None
for i in range(n - 1):
    key = (abs(a[i] + a[i + 1] - t), a[i] + a[i + 1], a[i])
    if best is None or key < best:
        best = key
        bx, by = a[i], a[i + 1]
print(best[0], bx, by)

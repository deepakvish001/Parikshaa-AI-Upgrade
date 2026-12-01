import sys

# Slow: for every hoarding, walks back over every earlier hoarding within k and takes the best.
# Correct, but when k is as long as the highway that is about n * n / 2 checks.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
h = [int(v) for v in data[2 + n:2 + 2 * n]]
best = None
for j in range(n):
    xj, hj = x[j], h[j]
    i = j - 1
    while i >= 0 and xj - x[i] <= k:
        s = h[i] + hj + xj - x[i]
        if best is None or s > best:
            best = s
        i -= 1
print("NO PAIR" if best is None else best)

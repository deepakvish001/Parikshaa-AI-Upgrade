import sys

# Mistake: prints the current window and then slides, for starts 0 .. n - k - 1. That is n - k
# totals: the window that ends on the last day is never printed, and with k = n nothing is.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
d = [int(x) for x in data[2:2 + n]]
total = sum(d[:k])
out = []
for s in range(n - k):
    out.append(total)
    total += d[s + k] - d[s]
print(" ".join(map(str, out)))

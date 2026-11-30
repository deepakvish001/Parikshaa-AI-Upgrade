import sys

# Bug: reads "at least k days" as "exactly k days" and only tries windows of k days. When the
# best stretch is longer than k, it prints a smaller total.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
window = sum(p[:k])
best = window
for i in range(k, n):
    window += p[i] - p[i - k]
    best = max(best, window)
print(best)

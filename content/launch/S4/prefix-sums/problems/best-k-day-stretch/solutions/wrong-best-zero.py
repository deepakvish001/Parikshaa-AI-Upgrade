import sys

# Mistake: starts best at 0, as if a stretch could never lose money. When every window is
# negative, no window beats 0, and it prints "0 1", a total that no stretch has.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[1 + i])
best, start = 0, 1
for s in range(1, n - k + 2):
    total = pre[s + k - 1] - pre[s - 1]
    if total > best:
        best, start = total, s
print(best, start)

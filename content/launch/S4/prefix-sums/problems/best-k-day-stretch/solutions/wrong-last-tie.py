import sys

# Mistake: replaces the best on ">=" instead of ">". On a tie the later start wins, but the
# statement asks for the earliest start day.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[1 + i])
best, start = pre[k], 1
for s in range(2, n - k + 2):
    total = pre[s + k - 1] - pre[s - 1]
    if total >= best:
        best, start = total, s
print(best, start)

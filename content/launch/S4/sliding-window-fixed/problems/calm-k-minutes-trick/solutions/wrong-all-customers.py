import sys

# Mistake: slides the window over ALL customers, not only the sleepy minutes. The alert minutes
# inside the window are then counted twice: once in base, once in the window.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
t = [int(x) for x in data[2 + n:2 + 2 * n]]
base = sum(c[i] for i in range(n) if t[i] == 0)
win = sum(c[:k])
best = win
for i in range(k, n):
    win += c[i] - c[i - k]
    best = max(best, win)
print(base + best)

import sys

# Mistake: looks only at stretches of exactly k days. A longer stretch can have a higher
# average (k = 2, profits 3 0 3: the 3 days average 2, every 2 days only 1.5).
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
s = sum(p[:k])
best = s
for i in range(k, n):
    s += p[i] - p[i - k]
    best = max(best, s)
print(best // k)

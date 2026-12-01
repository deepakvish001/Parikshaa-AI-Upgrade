import sys

# Mistake: uses a[i] < a[j] (a profit) instead of a[i] <= a[j] (no loss). Selling at the same
# price is allowed, so pairs of equal prices are wrongly thrown away.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
low = a[:]
for i in range(1, n):
    low[i] = min(low[i - 1], a[i])
high = a[:]
for j in range(n - 2, -1, -1):
    high[j] = max(high[j + 1], a[j])
best = 0
i = j = 0
while i < n and j < n:
    if low[i] < high[j]:
        best = max(best, j - i)
        j += 1
    else:
        if i == j:
            j += 1
        i += 1
print(best)

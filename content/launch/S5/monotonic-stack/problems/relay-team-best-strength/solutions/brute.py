import sys

# Tries every squad l..r with a running minimum and a running sum.
data = sys.stdin.read().split()
n = int(data[0])
s = [int(v) for v in data[1:1 + n]]
best = 0
for l in range(n):
    low, total = s[l], 0
    for r in range(l, n):
        low = min(low, s[r])
        total += s[r]
        best = max(best, low * total)
print(best)

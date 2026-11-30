import sys

# Brute force: try every pair of two different players and keep the biggest sum.
data = sys.stdin.read().split()
n = int(data[0])
scores = [int(x) for x in data[1:1 + n]]
best = None
for i in range(n):
    for j in range(i + 1, n):
        s = scores[i] + scores[j]
        if best is None or s > best:
            best = s
print(best)

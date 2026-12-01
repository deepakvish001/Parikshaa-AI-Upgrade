import sys

# Plainly correct: try every pair of starts a < b with b >= a + k (the blocks do not share a day)
# and add the two blocks day by day.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
best = 0
for a in range(n - k + 1):
    for b in range(a + k, n - k + 1):
        best = max(best, sum(v[a:a + k]) + sum(v[b:b + k]))
print(best)

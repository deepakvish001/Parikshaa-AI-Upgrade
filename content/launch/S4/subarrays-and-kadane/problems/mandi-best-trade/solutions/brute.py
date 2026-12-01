import sys

# Plainly correct: try every buy day a with every later sell day b, keep the largest profit.
# Not trading earns 0, so the answer starts at 0.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
best = 0
for a in range(n):
    for b in range(a + 1, n):
        best = max(best, p[b] - p[a])
print(best)

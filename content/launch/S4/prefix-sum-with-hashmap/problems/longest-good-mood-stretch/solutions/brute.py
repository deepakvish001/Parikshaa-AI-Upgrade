import sys

# Plainly correct: try every stretch of days and keep the longest one with more good days
# than bad days.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
best = 0
for l in range(n):
    bal = 0
    for r in range(l, n):
        bal += 1 if s[r] == "G" else -1
        if bal > 0 and r - l + 1 > best:
            best = r - l + 1
print(best)

import sys

# Plainly correct: try every level h from 0 to n, count the scores that are at least h,
# and keep the largest h where that count is at least h. O(n^2), fine for small tests.
data = sys.stdin.read().split()
n = int(data[0])
s = [int(x) for x in data[1:1 + n]]
best = 0
for h in range(0, n + 1):
    if sum(1 for x in s if x >= h) >= h:
        best = h
print(best)

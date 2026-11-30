import sys

# Plainly correct: try every stretch l..r, adding a[r] to a running total, and count the totals
# equal to k. O(n^2), for the small tests only.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for l in range(n):
    total = 0
    for r in range(l, n):
        total += a[r]
        if total == k:
            count += 1
print(count)

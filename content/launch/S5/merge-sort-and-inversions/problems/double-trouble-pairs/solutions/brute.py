import sys

# Brute force: check every pair i < j. O(n^2), fine for small tests only.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > 2 * a[j]:
            count += 1
print(count)

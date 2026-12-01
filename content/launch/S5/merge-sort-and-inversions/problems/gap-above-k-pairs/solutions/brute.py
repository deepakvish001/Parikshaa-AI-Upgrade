import sys

# Brute force: check every pair i < j. O(n^2).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] - a[j] > k:
            count += 1
print(count)

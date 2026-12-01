import sys

# Brute force: insertion sort, the simplest sort to check by eye. O(n^2), so only for small n.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(1, n):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x
print(" ".join(map(str, a)))

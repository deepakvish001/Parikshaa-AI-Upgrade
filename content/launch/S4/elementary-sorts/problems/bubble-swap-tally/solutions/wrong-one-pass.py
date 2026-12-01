import sys

# Bug: walks the rod only once. One pass carries the largest bangle to the end, but the rest is not sorted yet,
# so the swaps of the later passes are never counted.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
swaps = 0
for j in range(n - 1):
    if a[j] > a[j + 1]:
        a[j], a[j + 1] = a[j + 1], a[j]
        swaps += 1
print(swaps)

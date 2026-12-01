import sys

# Mistake: the shrink loop has no "left <= right" check. With K = 1 even an empty window
# (product 1) is not below K, so left runs past right, then past the end of the list.
data = sys.stdin.buffer.read().split()
n, K = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
left, prod, count = 0, 1, 0
for right in range(n):
    prod *= a[right]
    while prod >= K:
        prod //= a[left]
        left += 1
    count += right - left + 1
print(count)

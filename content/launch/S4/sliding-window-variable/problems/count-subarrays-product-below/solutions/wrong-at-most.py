import sys

# Mistake: shrinks only while prod > K, so a block whose product is exactly K is counted.
# The statement asks for a product strictly less than K.
data = sys.stdin.buffer.read().split()
n, K = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
left, prod, count = 0, 1, 0
for right in range(n):
    prod *= a[right]
    while left <= right and prod > K:
        prod //= a[left]
        left += 1
    count += right - left + 1
print(count)

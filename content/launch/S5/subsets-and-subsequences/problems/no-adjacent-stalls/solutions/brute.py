import sys

# Brute force: every bitmask with no two neighbouring bits set is one choice of stalls.
data = sys.stdin.read().split()
n, s = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for mask in range(1 << n):
    if mask & (mask >> 1):
        continue  # two neighbours are both chosen
    total = sum(a[i] for i in range(n) if mask >> i & 1)
    if total >= s:
        count += 1
print(count)

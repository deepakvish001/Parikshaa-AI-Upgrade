import sys

# Brute force: every bitmask with exactly n / 2 bits set is a team A; keep the ones that
# contain the first player (bit 0), so each split is seen once.
data = sys.stdin.read().split()
n = int(data[0])
r = [int(x) for x in data[1:1 + n]]
total = sum(r)
best, ways = None, 0
for mask in range(1 << n):
    if mask & 1 == 0 or bin(mask).count("1") != n // 2:
        continue
    sum_a = sum(r[i] for i in range(n) if mask >> i & 1)
    diff = abs(total - 2 * sum_a)
    if best is None or diff < best:
        best, ways = diff, 1
    elif diff == best:
        ways += 1
print(best, ways)

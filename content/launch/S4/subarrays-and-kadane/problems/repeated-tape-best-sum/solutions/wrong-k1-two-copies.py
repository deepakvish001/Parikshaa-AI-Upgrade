import sys

# Bug: always runs Kadane on 2 copies, also when k = 1. With only 1 copy on the roll, a piece
# cannot wrap from the last strip back to the first, but this solution lets it.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
total = sum(v)
cur = 0
best2 = v[0]
for i in range(2 * n):
    cur = cur + v[i % n] if cur > 0 else v[i % n]
    best2 = max(best2, cur)
ans = best2
if k >= 2 and total > 0:
    ans = best2 + (k - 2) * total
print(ans)

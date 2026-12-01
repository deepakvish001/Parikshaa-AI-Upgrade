import sys

# Bug: counts s // x splits for a box of s pieces instead of (s - 1) // x. When x divides s,
# s // x is 1 too many: a box of 30 with x = 30 needs no split at all, but this counts 1.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
lo, hi = 1, max(a)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if sum(s // mid for s in a) <= k:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

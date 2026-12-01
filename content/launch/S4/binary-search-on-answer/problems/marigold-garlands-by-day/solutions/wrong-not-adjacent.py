import sys

# Mistake: the check counts all open flowers and divides by k, as if any k open flowers made a
# garland. The flowers of a garland must come from k plants next to each other.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
b = [int(v) for v in data[3:3 + n]]
if m * k > n:
    print(-1)
else:
    lo, hi = min(b), max(b)
    ans = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        open_now = sum(1 for v in b if v <= mid)
        if open_now // k >= m:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)

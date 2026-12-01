import sys

# Mistake: the check counts x // i cells in line i, forgetting that a line has only c cells.
# Lines with x // i > c are over-counted, so the count is too big and the answer too small.
n, m, k = map(int, sys.stdin.read().split())
r, c = min(n, m), max(n, m)
lo, hi = 1, n * m
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    total = 0
    for i in range(1, r + 1):
        t = mid // i
        if t == 0:
            break
        total += t
        if total >= k:
            break
    if total >= k:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

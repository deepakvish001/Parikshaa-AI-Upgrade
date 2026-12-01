import sys

# Mistake: mixes the half-open update into the closed loop. With while lo <= hi, setting
# hi = mid (instead of hi = mid - 1) does not shrink the range once lo = hi = mid and the road
# goes down there, so the loop never ends.
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [0] + [int(x) for x in data[1:1 + n]]
lo, hi = 1, n - 1
ans = n
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if h[mid] > h[mid + 1]:
        ans = mid
        hi = mid
    else:
        lo = mid + 1
print(ans)

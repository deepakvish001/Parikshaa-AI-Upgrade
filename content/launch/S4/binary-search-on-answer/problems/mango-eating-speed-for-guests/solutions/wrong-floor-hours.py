import sys

# Mistake: counts the hours of a crate as x // s (rounded down) instead of rounding up.
# A crate of 9 mangoes at speed 6 takes 2 hours, not 1, so this speed looks faster than it is.
data = sys.stdin.buffer.read().split()
n, h = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
lo, hi = 1, max(a)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    hours = sum(x // mid for x in a)
    if hours <= h:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

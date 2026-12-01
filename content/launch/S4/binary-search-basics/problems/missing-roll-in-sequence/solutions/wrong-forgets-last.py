import sys

# Mistake: starts ans at -1, as in the "find x" template. When the missing number is n + 1, no
# place is shifted, ans is never set, and it prints -1, although a tiffin is always missing.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
lo, hi = 1, n
ans = -1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if a[mid] != mid:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

import sys

# Mistake: stores the cards in a 0-based list and compares a[i] with the list index i,
# forgetting that seats are numbered from 1. It looks for a[i] = i - 1 in seat terms.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lo, hi = 0, n - 1
ans = -1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if a[mid] - mid >= 0:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans if ans != -1 and a[ans] == ans else -1)

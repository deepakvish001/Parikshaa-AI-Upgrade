import sys

# Mistake: the check counts pairs with a gap strictly less than x (< instead of <=). Then the first
# x with enough pairs is 1 more than the k-th gap.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
h = sorted(int(v) for v in data[2:2 + n])
lo, hi = 0, h[-1] - h[0]
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    total = 0
    i = 0
    for j in range(n):
        while h[j] - h[i] >= mid and i < j:
            i += 1
        total += j - i
        if total >= k:
            break
    if total >= k:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

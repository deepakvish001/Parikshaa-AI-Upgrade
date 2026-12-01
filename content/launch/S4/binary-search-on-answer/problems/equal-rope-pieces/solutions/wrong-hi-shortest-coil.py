import sys

# Bug: sets hi to the SHORTEST coil, as if every coil had to give at least 1 piece. A short coil
# can simply be left unused, so the answer can be longer than the shortest coil.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
L = [int(x) for x in data[2:2 + n]]
lo, hi = 1, min(L)
ans = 0
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if sum(x // mid for x in L) >= k:
        ans = mid
        lo = mid + 1
    else:
        hi = mid - 1
print(ans)

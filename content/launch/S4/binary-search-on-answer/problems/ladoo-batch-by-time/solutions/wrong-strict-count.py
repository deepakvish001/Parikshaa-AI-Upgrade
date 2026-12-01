import sys

# Bug: the check asks for MORE than P batches (got > P) instead of at least P. Exactly P batches
# is already enough, so this waits for the minute of batch P + 1 whenever that is later.
data = sys.stdin.buffer.read().split()
n, P = int(data[0]), int(data[1])
t = [int(x) for x in data[2:2 + n]]
lo, hi = 1, min(t) * (P + 1)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if sum(mid // x for x in t) > P:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)

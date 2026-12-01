import sys

# Bug: handles 1 seed, but forgets the case where every weight is the same. Then hi - lo = 0
# and the bucket formula divides by 0: ZeroDivisionError.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
if n == 1:
    print(0)
    sys.exit()
lo, hi = min(a), max(a)
cnt = [0] * n
bmin = [0] * n
bmax = [0] * n
for v in a:
    b = (v - lo) * (n - 1) // (hi - lo)
    if cnt[b] == 0:
        bmin[b] = bmax[b] = v
    else:
        bmin[b] = min(bmin[b], v)
        bmax[b] = max(bmax[b], v)
    cnt[b] += 1
best = 0
prev = bmax[0]
for b in range(1, n):
    if cnt[b]:
        best = max(best, bmin[b] - prev)
        prev = bmax[b]
print(best)

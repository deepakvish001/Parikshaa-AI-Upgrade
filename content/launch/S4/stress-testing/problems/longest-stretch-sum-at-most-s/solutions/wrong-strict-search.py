import sys
from bisect import bisect_right

# Tempting: the same prefix maximum idea, but the search asks for best[l] > need instead of
# best[l] >= need. That throws away the stretches whose total is exactly S.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pre = [0] * (n + 1)
best = [0] * (n + 1)
ans = 0
for r in range(1, n + 1):
    pre[r] = pre[r - 1] + a[r - 1]
    need = pre[r] - S
    l = bisect_right(best, need, 0, r)
    ans = max(ans, r - l)
    best[r] = max(best[r - 1], pre[r])
print(ans)

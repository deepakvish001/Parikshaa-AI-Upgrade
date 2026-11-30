import sys
from bisect import bisect_left

sys.setrecursionlimit(10000)


def list_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    list_sums(w, i + 1, end, s + w[i], out)
    list_sums(w, i + 1, end, s, out)


# Wrong: uses bisect_left(second, W - x) - 1, the largest y STRICTLY below W - x.
# A pair with x + y == W is never chosen, so when the best load is exactly W
# it prints something smaller.
data = sys.stdin.read().split()
n, W = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
mid = n // 2
first, second = [], []
list_sums(w, 0, mid, 0, first)
list_sums(w, mid, n, 0, second)
second.sort()
best = 0
for x in first:
    if x > W:
        continue
    j = bisect_left(second, W - x) - 1
    if j >= 0 and x + second[j] > best:
        best = x + second[j]
print(best)

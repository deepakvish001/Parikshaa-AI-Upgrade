import sys
from bisect import bisect_left

sys.setrecursionlimit(10000)


def collect_sums(a, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(a, i + 1, end, s + a[i], out)
    collect_sums(a, i + 1, end, s, out)


# Wrong: a binary search only says whether need is in the right half, so each left sum adds 1.
# When several right subsets have the same sum (zeros, equal values), the other matches are lost.
def count_target(a, k):
    n = len(a)
    mid = n // 2
    left, right = [], []
    collect_sums(a, 0, mid, 0, left)
    collect_sums(a, mid, n, 0, right)
    right.sort()
    total = 0
    for s in left:
        need = k - s
        j = bisect_left(right, need)
        if j < len(right) and right[j] == need:
            total += 1
    return total


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(count_target(a, k))

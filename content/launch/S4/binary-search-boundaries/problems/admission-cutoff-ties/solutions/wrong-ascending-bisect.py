import sys
from bisect import bisect_left, bisect_right

# Bug: calls bisect_left / bisect_right on the merit list as if it were sorted in increasing
# order. The list is non-increasing, so the two bounds land in the wrong places and the count
# of tied students is wrong.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for j in range(q):
    k = int(data[2 + n + j])
    cut = a[k - 1]
    tied = bisect_right(a, cut) - bisect_left(a, cut)
    out.append(f"{cut} {tied}")
sys.stdout.write("\n".join(out) + "\n")

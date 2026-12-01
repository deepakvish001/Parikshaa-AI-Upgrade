import sys
from bisect import bisect_left

# Bug: looks for the first a[j] >= a[i] + d in the whole list, not only after i, and adds n - j.
# For d > 0 that j is always after i, so it works; for d = 0 it finds the first student with day a[i],
# which can be i itself or a student before i, so it also counts i paired with itself and pairs twice.
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = 0
for i in range(n):
    j = bisect_left(a, a[i] + d)
    cnt += n - j
sys.stdout.write(str(cnt) + "\n")

import sys
from bisect import bisect_left, bisect_right

# Bug: searches the first review day > l instead of >= l, so a review that falls exactly on
# day l is not counted.
data = sys.stdin.buffer.read().split()
m, q = int(data[0]), int(data[1])
days = []
for i in range(m):
    d = int(data[2 + i])
    days.extend((d + 1, d + 3, d + 7, d + 21))
days.sort()
out = []
pos = 2 + m
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    first = bisect_right(days, l)        # should be bisect_left(days, l)
    last = bisect_right(days, r) - 1
    out.append(last - first + 1)
sys.stdout.write("\n".join(map(str, out)) + "\n")

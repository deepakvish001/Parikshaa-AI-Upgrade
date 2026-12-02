import sys
from bisect import bisect_left

# Tempting: "the shortest slot leaves the most room, so shortest-first must be the best".
# It prints Raju's count as the maximum too, so it always says YES. A slot that is short but
# sits across 2 longer slots makes shortest-first lose 1 (for example 0 5, 4 6, 5 10).
data = sys.stdin.buffer.read().split()
n = int(data[0])
slots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
starts, ends = [], []
g = 0
for l, r in sorted(slots, key=lambda s: (s[1] - s[0], s[0])):
    k = bisect_left(starts, r)
    if k > 0 and ends[k - 1] > l:
        continue
    starts.insert(k, l)
    ends.insert(k, r)
    g += 1
print(g, g)
print("YES")

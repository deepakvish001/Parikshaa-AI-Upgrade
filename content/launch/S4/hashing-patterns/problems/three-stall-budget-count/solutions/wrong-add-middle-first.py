import sys
from itertools import repeat

# Bug: puts the middle stall j into the map before scanning the right stalls, so the "left" stall
# can be stall j itself and a triple j, j, k with 2 * a[j] + a[k] = T is counted.
data = sys.stdin.buffer.read().split()
n, T = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
before = {}
ways = 0
for j in range(n):
    before[a[j]] = before.get(a[j], 0) + 1
    ways += sum(map(before.get, [T - a[j] - x for x in a[j + 1:]], repeat(0)))
print(ways)

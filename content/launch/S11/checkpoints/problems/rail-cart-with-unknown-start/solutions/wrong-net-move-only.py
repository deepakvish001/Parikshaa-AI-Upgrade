import sys
from bisect import bisect_right, insort
data = [int(x) for x in sys.stdin.read().split()]
n, w = data[0], data[1]
s = 0
seen = [0]
answer = 0
for x in data[2:]:
    s += x
    answer += bisect_right(seen, s - w) + len(seen) - bisect_right(seen, s + w - 1)
    insort(seen, s)
print(answer)

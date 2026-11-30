# Works out the load at every moment from scratch, with no running count:
# just after the people get off at stop k, the load is (all who got on at stops 1..k-1)
# minus (all who got off at stops 1..k); just after the boarding, add the b of stop k.
# It checks both moments of every stop, plus the empty start. O(n^2), small tests only.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = []
b = []
for i in range(1, n + 1):
    a.append(int(data[2 * i - 1]))
    b.append(int(data[2 * i]))
best = 0
for k in range(1, n + 1):
    got_on = 0
    for j in range(0, k - 1):
        got_on = got_on + b[j]
    got_off = 0
    for j in range(0, k):
        got_off = got_off + a[j]
    after_off = got_on - got_off
    after_on = after_off + b[k - 1]
    if after_off > best:
        best = after_off
    if after_on > best:
        best = after_on
print(best)

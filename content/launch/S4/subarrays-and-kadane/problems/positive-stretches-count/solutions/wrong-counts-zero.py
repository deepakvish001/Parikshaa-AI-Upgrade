import sys

# Mistake: counts a stretch when its total is >= 0. A stretch that totals exactly 0 did not
# make money, so it is not good, but this program counts it.
data = sys.stdin.buffer.read().split()
n = int(data[0])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[i])
count = 0
for lo in range(1, n + 1):
    base = pre[lo - 1]
    for hi in range(lo, n + 1):
        if pre[hi] - base >= 0:
            count += 1
print(count)

import sys

# Counts the turns by looking only at the 2 next-door heights: i is a turn when
# h[i - 1] < h[i] > h[i + 1] or h[i - 1] > h[i] < h[i + 1]. A flat top like 1 3 3 1 has no such i,
# so its peak is never counted.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
if n == 1 or all(x == h[0] for x in h):
    print(1)
else:
    turns = 0
    for i in range(1, n - 1):
        if (h[i - 1] < h[i] > h[i + 1]) or (h[i - 1] > h[i] < h[i + 1]):
            turns += 1
    print(turns + 2)

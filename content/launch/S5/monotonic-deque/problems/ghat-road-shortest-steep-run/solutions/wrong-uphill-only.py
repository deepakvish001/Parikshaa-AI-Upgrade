import sys
from collections import deque


def shortest_steep(h, d):
    # bug: only counts climbs: the lowest point must come before the highest one,
    # so a steep run that goes downhill is never found
    best = -1
    lo = deque()
    for r in range(len(h)):
        while lo and h[lo[-1]] >= h[r]:
            lo.pop()
        lo.append(r)
        # the latest earlier index whose height is at most h[r] - d
        j = -1
        for idx in reversed(lo):
            if h[r] - h[idx] >= d:
                j = idx
                break
        if j != -1 and (best == -1 or r - j + 1 < best):
            best = r - j + 1
    return best


data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
h = [int(v) for v in data[2:2 + n]]
print(shortest_steep(h, d))

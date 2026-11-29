# Moves the clock forward one minute at a time, k times, like watching the wall clock.
import sys

data = sys.stdin.read().split()
h, m, k = int(data[0]), int(data[1]), int(data[2])
for _ in range(k):
    m += 1
    if m == 60:
        m = 0
        h += 1
        if h == 24:
            h = 0
print(h, m)

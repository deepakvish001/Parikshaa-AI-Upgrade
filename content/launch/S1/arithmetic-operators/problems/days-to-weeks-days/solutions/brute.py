# Ticks off the days on a calendar: every time 7 days are ticked, 1 more full week is done.
import sys

d = int(sys.stdin.read().split()[0])
w = 0
left = 0
for _ in range(d):
    left += 1
    if left == 7:
        w += 1
        left = 0
print(w, left)

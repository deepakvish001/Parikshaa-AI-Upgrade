# Moves a clock forward 1 minute at a time from the start time and counts the minutes
# until the clock shows the end time again. It always moves at least 1 minute, so equal
# times count a full day.
import sys

data = sys.stdin.read().split()
h1, m1, h2, m2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])
h, m = h1, m1
count = 0
while True:
    m += 1
    if m == 60:
        m = 0
        h += 1
        if h == 24:
            h = 0
    count += 1
    if h == h2 and m == m2:
        break
print(count)

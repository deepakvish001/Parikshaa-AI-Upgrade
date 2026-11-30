# Acts out the story one day at a time: climb in the day, check the top, slip at night.
# Exactly what happens in the well, so it is a good check, but it needs one round per day,
# far too many when h is 10^18. Used only on the small tests.
import sys

data = sys.stdin.read().split()
h = int(data[0])
u = int(data[1])
d = int(data[2])
height = 0
day = 0
out = False
while not out:
    day = day + 1
    height = height + u          # the day's climb
    if height >= h:
        out = True               # out during the day: no slip tonight
    else:
        height = height - d      # the night's slip
print(day)

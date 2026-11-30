# Walks the clock from the opening hour, 1 hour at a time, until the closing hour,
# and collects every hour it passes. The shop is open at t if t was collected.
import sys

data = sys.stdin.read().split()
o, c, t = int(data[0]), int(data[1]), int(data[2])
open_hours = set()
h = o
while h != c:
    open_hours.add(h)
    h = (h + 1) % 24
if t in open_hours:
    print("OPEN")
else:
    print("CLOSED")

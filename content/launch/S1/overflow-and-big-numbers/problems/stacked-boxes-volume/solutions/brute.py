# Fills the godown the long way: one strip of l, then w strips for the floor, then h floors.
import sys

l, w, h = (int(x) for x in sys.stdin.read().split()[:3])
floor = 0
for strip in range(w):
    floor += l          # one strip along the length has l cubes
vol = 0
for level in range(h):
    vol += floor        # h floors stacked up
print(vol)

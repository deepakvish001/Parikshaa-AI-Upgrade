# Clamp x into the band with max and min. If clamping does not move it, it was inside.
import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])
clamped = min(max(x, lo), hi)
if clamped == x:
    print("INSIDE")
else:
    print("OUTSIDE")

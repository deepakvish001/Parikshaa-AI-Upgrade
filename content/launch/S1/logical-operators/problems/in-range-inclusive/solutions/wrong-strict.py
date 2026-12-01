import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])
if lo < x and x < hi:         # < leaves out the 2 ends, but the band includes them
    print("INSIDE")
else:
    print("OUTSIDE")

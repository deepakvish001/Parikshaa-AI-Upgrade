import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, px, py = (int(v) for v in data[:6])
if x1 <= px and px <= x2 and y1 <= py and py <= y2:
    print("INSIDE")            # a point on a side is counted as INSIDE; BORDER is never printed
else:
    print("OUTSIDE")

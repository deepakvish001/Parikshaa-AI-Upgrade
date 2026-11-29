# Asks the questions in the other order: strictly inside first, then the closed plot, then outside.
import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, px, py = (int(v) for v in data[:6])
if x1 < px < x2 and y1 < py < y2:
    print("INSIDE")
elif x1 <= px <= x2 and y1 <= py <= y2:
    print("BORDER")
else:
    print("OUTSIDE")

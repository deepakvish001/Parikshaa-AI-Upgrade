import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # the plot is already read
px, py = int(data[4]), int(data[5])                                       # the tube well is already read

# yahan likho: print INSIDE, BORDER or OUTSIDE for the point (px, py)

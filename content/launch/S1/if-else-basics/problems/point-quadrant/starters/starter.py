import sys

data = sys.stdin.read().split()
x, y = int(data[0]), int(data[1])   # the cone's position is already read

# yahan likho: if x > 0, check y (quadrant 1 or 4); else check y (quadrant 2 or 3); print the quadrant

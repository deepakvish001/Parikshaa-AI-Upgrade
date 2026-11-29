import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = (int(v) for v in data[0:4])
x3, y3, x4, y4 = (int(v) for v in data[4:8])   # both rooms are already read: (x1, y1)-(x2, y2) and (x3, y3)-(x4, y4)

# yahan likho: print the area of the part where the 2 rooms overlap (0 if they only touch or do not meet); it can be up to 4 x 10^18

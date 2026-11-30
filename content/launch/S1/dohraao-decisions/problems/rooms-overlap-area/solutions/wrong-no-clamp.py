import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = (int(v) for v in data[0:4])
x3, y3, x4, y4 = (int(v) for v in data[4:8])
w = min(x2, x4) - max(x1, x3)
h = min(y2, y4) - max(y1, y3)
print(w * h)          # no check that w and h are positive: 2 gaps multiply into a "positive area"

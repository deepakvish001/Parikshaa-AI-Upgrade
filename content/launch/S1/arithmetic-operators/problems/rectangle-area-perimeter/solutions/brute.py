# Counts like a farmer with a measuring rope: 1-metre squares row by row for the area,
# and 1-metre pieces of wire side by side for the fence.
import sys

data = sys.stdin.read().split()
l, w = int(data[0]), int(data[1])
area = 0
for _ in range(w):        # each row of the patch has l squares
    area += l
fence = 0
for _ in range(2):        # 2 long sides and 2 short sides
    for _ in range(l):
        fence += 1
    for _ in range(w):
        fence += 1
print(area, fence)

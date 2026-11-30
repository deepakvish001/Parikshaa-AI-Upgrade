# Packs the mangoes box by box, like Farhan does by hand: open a new box while some mangoes are still loose.
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
boxes = 0
packed = 0
while packed < n:
    boxes += 1
    packed += k
print(boxes)

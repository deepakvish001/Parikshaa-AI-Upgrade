import sys

data = sys.stdin.read().split()
x, y = int(data[0]), int(data[1])
if x > 0:
    if y > 0:
        q = 1
    else:
        q = 2          # quadrants 2 and 4 are swapped
else:
    if y > 0:
        q = 4
    else:
        q = 3
print(q)

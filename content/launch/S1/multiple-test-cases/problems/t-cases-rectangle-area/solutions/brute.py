# Reads the input line by line, and multiplies the slow school way: by doubling and halving
# (only + and //), with no "*" between l and w. About 30 rounds per field.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for i in range(1, t + 1):
    a, b = lines[i].split()
    l, w = int(a), int(b)
    area = 0
    while w > 0:
        if w % 2 == 1:
            area += l
        l = l + l
        w = w // 2
    print(area)

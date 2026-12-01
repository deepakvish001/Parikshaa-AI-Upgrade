# Counts the area row by row: the field has `length` rows, each `width` square metres long.
import sys

data = sys.stdin.read().split()
length, width = int(data[0]), int(data[1])
area = 0
for _ in range(length):
    area += width
print(area)

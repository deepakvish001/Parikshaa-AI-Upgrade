import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])   # day, month and year are already read

# yahan likho: check the month, the days in that month and the leap year rule; print VALID or INVALID

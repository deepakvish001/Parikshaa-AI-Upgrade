import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])   # day, month and year are already read

# yahan likho: find the number of days in month m (leap rule for February), then move to the next day,
# rolling over the month and the year when needed; print it as "d m y"

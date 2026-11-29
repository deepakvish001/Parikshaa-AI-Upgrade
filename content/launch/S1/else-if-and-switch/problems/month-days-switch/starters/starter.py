import sys

data = sys.stdin.read().split()
m, y = int(data[0]), int(data[1])   # the month and the year are already read

# yahan likho: switch on m with grouped cases (31-day months, 30-day months, February with the leap rule); print the days

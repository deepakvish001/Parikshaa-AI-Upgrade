import sys

data = sys.stdin.read().split()
d1 = int(data[0])   # the first day of the leave is already read
d2 = int(data[1])   # the last day of the leave is already read

# yahan likho: count the days from d1 to d2 with a loop, both ends included
# (if d2 < d1, go up to 365 and then on from day 1); print the count

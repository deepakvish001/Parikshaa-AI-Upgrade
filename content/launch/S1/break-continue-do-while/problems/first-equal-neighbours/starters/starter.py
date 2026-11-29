import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of days is already read; the step counts are data[1] to data[n]

# yahan likho: keep the step count of the day before in prev; for days i = 2 to n compare the value with prev and break at the first match; print that day i, or NONE

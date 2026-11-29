import sys

data = sys.stdin.read().split()
h = int(data[0])   # the depth of the well is already read
u = int(data[1])   # the climb in one day is already read
d = int(data[2])   # the slip in one night is already read

# yahan likho: find the day on which the snail gets out and print it
# (a day-by-day loop is too slow when h is 10^18: work out a formula)

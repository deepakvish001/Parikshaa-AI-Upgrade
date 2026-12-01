import sys

data = sys.stdin.read().split()
d, h = int(data[0]), int(data[1])   # the day number and the holiday flag are already read

# yahan likho: if d is 6 or d is 7 or h is 1, print OFF; else print WORK

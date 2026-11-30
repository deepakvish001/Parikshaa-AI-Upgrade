import sys

data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])   # the hour (0 to 23) and the minute are already read

# yahan likho: print the smaller angle between the 2 hands in degrees, with exactly 1 decimal (like 22.5 or 90.0)

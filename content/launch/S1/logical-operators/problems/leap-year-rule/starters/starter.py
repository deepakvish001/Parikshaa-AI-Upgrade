import sys

data = sys.stdin.read().split()
y = int(data[0])   # the year is already read

# yahan likho: if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0, print LEAP; else print NOT LEAP

import sys

data = sys.stdin.read().split()
h1, m1, h2, m2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # start time h1:m1 and end time h2:m2 are already read

# yahan likho: print the minutes from start to end; an earlier or equal end time is on the next day

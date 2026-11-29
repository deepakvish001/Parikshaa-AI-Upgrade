import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])   # the reading and the 2 ends of the band are already read

# yahan likho: if lo <= x and x <= hi (2 comparisons joined by and), print INSIDE; else print OUTSIDE

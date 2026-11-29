import sys

data = sys.stdin.read().split()
p, w = int(data[0]), int(data[1])   # number of people and total weight are already read

# yahan likho: print OK if p <= 8 and w <= 680, otherwise print OVERLOAD

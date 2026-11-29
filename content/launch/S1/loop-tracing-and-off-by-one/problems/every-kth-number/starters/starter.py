import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of saplings in the row is already read
k = int(data[1])   # the step k is already read

# yahan likho: a loop over k, 2k, 3k, ... up to n (n included); print them on one line, 1 space apart

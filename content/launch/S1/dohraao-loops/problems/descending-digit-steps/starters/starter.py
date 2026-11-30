import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of steps is already read

# yahan likho: print n rows; row i has n - i spaces, then the digits i, i - 1, ..., 1 with no spaces between them

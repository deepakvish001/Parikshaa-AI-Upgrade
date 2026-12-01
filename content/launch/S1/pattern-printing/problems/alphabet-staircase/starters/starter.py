import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of rows is already read

# yahan likho: print n rows; row i has the first i capital letters A, B, C, ... with no spaces (letter number j is 'A' + j - 1)

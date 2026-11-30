import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of rows is already read

# yahan likho: print n * (n + 1) // 2 (multiply first, then halve)

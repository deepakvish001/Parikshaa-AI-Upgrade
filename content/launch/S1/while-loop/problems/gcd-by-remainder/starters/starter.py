import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])   # a and b are already read

# yahan likho: while b is not 0, replace (a, b) by (b, a % b); then print a

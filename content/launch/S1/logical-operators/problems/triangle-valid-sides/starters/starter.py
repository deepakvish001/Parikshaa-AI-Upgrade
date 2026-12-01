import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])   # the 3 pole lengths are already read

# yahan likho: print YES if a + b > c, a + c > b and b + c > a are all true, else print NO

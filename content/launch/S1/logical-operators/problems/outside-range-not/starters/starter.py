import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])   # the truck position and the camera stretch are already read

# yahan likho: print YES if x is NOT inside lo..hi (use ! around the inside test), else print NO

import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])   # Gang A's stretch is already read
c, d = int(data[2]), int(data[3])   # Gang B's stretch is already read

# yahan likho: decide if the 2 stretches share at least one point; print YES or NO

import sys

data = sys.stdin.read().split()
seat1, seat2, seat3 = int(data[0]), int(data[1]), int(data[2])   # the 3 badge numbers are already read

# yahan likho: move everyone one seat left with one temp variable, then print seat1 seat2 seat3

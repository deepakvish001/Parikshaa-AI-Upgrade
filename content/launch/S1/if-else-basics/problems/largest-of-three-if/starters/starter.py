import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])   # the 3 stall results are already read

# yahan likho: keep a running best (start with a, then check b, then c) using only if, and print it

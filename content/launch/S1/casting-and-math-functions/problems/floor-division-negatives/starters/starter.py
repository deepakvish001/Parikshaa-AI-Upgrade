import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])   # the time a and the slot length b are already read

# yahan likho: find the real floor of a / b (round down, even for negative a) and print it

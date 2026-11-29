import sys

data = sys.stdin.read().split()
o, t = int(data[0]), int(data[1])   # the marks obtained and the total marks are already read

# yahan likho: find the percentage o * 100 / t, cut to a whole number, and print it

import sys

data = sys.stdin.read().split()
m = int(data[0])   # the total minutes are already read

# yahan likho: round m minutes to the nearest whole hour (30 minutes rounds up) and print it

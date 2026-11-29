import sys

data = sys.stdin.read().split()
m, y, s = int(data[0]), int(data[1]), int(data[2])   # marks, family income and the sports flag are already read

# yahan likho: print ELIGIBLE if (m >= 85 and y <= 250000) or (s is 1 and m >= 60), else print NOT ELIGIBLE

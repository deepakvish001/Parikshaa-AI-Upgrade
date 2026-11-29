import sys

data = sys.stdin.read().split()
m1, m2, m3, m4, m5 = (int(x) for x in data[:5])   # the 5 subject marks are already read

# yahan likho: print the total on line 1, then the average total / 5 with exactly 2 decimals on line 2

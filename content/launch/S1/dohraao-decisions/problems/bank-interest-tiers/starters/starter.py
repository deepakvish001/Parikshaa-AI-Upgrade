import sys

data = sys.stdin.read().split()
p = int(data[0])   # the deposit amount is already read

# yahan likho: pick the rate (3, 4 or 5) from the band of p, then print p * rate / 100 rounded down

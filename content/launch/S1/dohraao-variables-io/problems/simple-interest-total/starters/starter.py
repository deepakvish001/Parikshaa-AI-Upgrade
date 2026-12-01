import sys

data = sys.stdin.read().split()
P, r, t = int(data[0]), int(data[1]), int(data[2])   # the loan, the rate and the years are already read

# yahan likho: print the simple interest P * r * t / 100 (whole rupees, cut down), then the total P + interest

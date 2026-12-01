import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
print((a + b + c) / 3)     # right value, but printed as 84.33333333333333 or 84.0, not with 2 decimals

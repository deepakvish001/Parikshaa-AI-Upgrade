import sys

data = sys.stdin.read().split()
p, q, d = int(data[0]), int(data[1]), int(data[2])
print(p * q * (100 - d) // 100)   # cuts the amount to pay instead of the discount

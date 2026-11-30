import sys

data = sys.stdin.read().split()
p, q, d = int(data[0]), int(data[1]), int(data[2])   # the price, the quantity and the discount are already read

# yahan likho: find the full price, the discount (multiply first, then divide by 100) and print the amount to pay

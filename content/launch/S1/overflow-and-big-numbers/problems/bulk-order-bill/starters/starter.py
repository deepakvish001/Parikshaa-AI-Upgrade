import sys

data = sys.stdin.read().split()
p, q, d = int(data[0]), int(data[1]), int(data[2])   # price, quantity and discount percent are already read

# yahan likho: bill = p * q, discount = bill * d / 100 (rounded down), print bill - discount

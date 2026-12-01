import sys

data = sys.stdin.read().split()
p, x, y = int(data[0]), int(data[1]), int(data[2])
price_a = p - x
price_b = p - p * y // 100
if price_b > price_a:          # picks the coupon that leaves the bigger price
    print("B")
    print(price_b)
else:
    print("A")
    print(price_a)

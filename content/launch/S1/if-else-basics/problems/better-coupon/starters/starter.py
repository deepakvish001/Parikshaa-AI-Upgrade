import sys

data = sys.stdin.read().split()
p, x, y = int(data[0]), int(data[1]), int(data[2])   # the price, coupon A's rupees off and coupon B's percent off are already read

# yahan likho: find both final prices, then print the better coupon (A on a tie) and its price on the next line

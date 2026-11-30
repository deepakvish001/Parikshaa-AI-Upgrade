import sys

data = sys.stdin.read().split()
x = int(data[0])   # the order amount in rupees is already read

# yahan likho: if x is 499 or more print FREE and then x; otherwise print FEE 40 and then x + 40

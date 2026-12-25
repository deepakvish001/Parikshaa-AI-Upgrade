import sys


data = sys.stdin.read().split()
p = int(data[0])   # the price of one cupcake is already read
b = int(data[1])   # the price of one box is already read
n = int(data[2])   # the number of cupcakes is already read

# this gives a wrong total: find and fix the bug
total = p + b * n
print(total)

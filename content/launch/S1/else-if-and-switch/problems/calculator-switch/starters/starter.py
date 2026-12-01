import sys

data = sys.stdin.read().split()
a, op, b = int(data[0]), data[1], int(data[2])   # the 2 numbers and the operator are already read

# yahan likho: switch on op; for / and %, print ERROR when b is 0; otherwise print the result (cut the quotient toward zero, like C)

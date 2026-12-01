import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of guests n is already read
MOD = 1000000007

# yahan likho: multiply 1 x 2 x ... x n in a while loop, taking % 1000000007 after every multiplication; print the result (0! = 1)

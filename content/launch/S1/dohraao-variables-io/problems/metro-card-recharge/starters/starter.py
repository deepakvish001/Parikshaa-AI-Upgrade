import sys

data = sys.stdin.read().split()
b, k, r = int(data[0]), int(data[1]), int(data[2])   # the balance, the number of recharges and the amount per recharge are already read

# yahan likho: print the new balance b + k * r (it can pass 2^31 - 1, so work it out in 64-bit)

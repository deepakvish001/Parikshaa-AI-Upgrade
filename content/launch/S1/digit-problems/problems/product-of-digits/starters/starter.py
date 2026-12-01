import sys

data = sys.stdin.read().split()
n = int(data[0])   # the ticket number is already read

# yahan likho: multiply all the digits of n with a while loop (n % 10 gives a digit, n // 10 drops it); print the product

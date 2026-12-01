import sys

data = sys.stdin.read().split()
n = int(data[0])   # the change in balance is already read (Python ints have no size limit)

# yahan likho: if n > 0 print POSITIVE, else if n < 0 print NEGATIVE, else print ZERO

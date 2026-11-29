import sys

data = sys.stdin.read().split()
n = int(data[0])   # the board side is already read

# yahan likho: print n * (n + 1) * (2n + 1) / 6, dividing only at the end

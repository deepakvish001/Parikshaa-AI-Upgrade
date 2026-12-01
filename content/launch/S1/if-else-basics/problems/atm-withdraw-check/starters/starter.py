import sys

data = sys.stdin.read().split()
b, w = int(data[0]), int(data[1])   # the balance and the amount (in paise) are already read

# yahan likho: if w is at most b, print the new balance b - w; else print INSUFFICIENT

import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])   # the number of mangoes and the mangoes per box are already read

# yahan likho: find how many boxes are needed, ceil(n / k), using whole numbers only, and print it

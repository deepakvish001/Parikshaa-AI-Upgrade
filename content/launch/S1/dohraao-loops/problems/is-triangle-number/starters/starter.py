import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of oranges is already read

# yahan likho: add k = 1, 2, 3, ... to a 64-bit total while the total is less than n; then print YES and k if the total equals n, else print NO

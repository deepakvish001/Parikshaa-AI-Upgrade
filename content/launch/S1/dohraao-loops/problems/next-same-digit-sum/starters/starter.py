import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read

# yahan likho: find the digit sum of n, then try m = n + 1, n + 2, ... and print the first m
# whose digit sum is the same (take the digits of a copy of m)

import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of rows is already read

# yahan likho: for each row r (0 to n - 1), start with v = 1 and print it; then for k from 0 to r - 1 set v = v * (r - k) / (k + 1) (multiply first, 64-bit) and print a space and v

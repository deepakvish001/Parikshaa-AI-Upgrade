import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read; the marks are int(data[1]), int(data[2]), ..., int(data[n])

# yahan likho: use a for loop over i = 1 to n to add the marks to a total that starts at 0;
# then print total / n with exactly 2 decimals

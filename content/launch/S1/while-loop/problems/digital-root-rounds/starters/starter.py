import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read

# yahan likho: while n has 2 or more digits (n >= 10), replace n by the sum of its digits
# (an inner while loop) and count the round; then print the rounds and the final digit

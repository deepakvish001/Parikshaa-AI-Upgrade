import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read

# yahan likho: while n is not 1, halve it if it is even, else make it 3 * n + 1, and count each move;
# then print the count

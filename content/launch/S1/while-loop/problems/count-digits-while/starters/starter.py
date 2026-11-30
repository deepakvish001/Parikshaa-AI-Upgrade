import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number for the board is already read

# yahan likho: count the digits of n with a while loop (n // 10 each round); remember that 0 has 1 digit; print the count

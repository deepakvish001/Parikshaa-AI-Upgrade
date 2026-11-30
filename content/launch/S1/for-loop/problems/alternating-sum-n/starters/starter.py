import sys

data = sys.stdin.read().split()
n = int(data[0])   # how many moves Anbu makes, already read

# yahan likho: with a for loop over i = 1..n add sign * i to a total, flipping the sign (1, -1, 1, ...) every round; print the total

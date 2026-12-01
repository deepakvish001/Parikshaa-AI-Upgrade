import sys

data = sys.stdin.read().split()
n = int(data[0])   # how many hours; the changes themselves are data[1] to data[n]

# yahan likho: with a for loop take each change (x = int(data[i])), add it to a running total, and print the total after each hour, one per line

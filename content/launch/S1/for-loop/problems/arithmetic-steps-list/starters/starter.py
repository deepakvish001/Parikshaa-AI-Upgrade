import sys

data = sys.stdin.read().split()
a, d, c = int(data[0]), int(data[1]), int(data[2])   # first stone, step and number of stones, already read

# yahan likho: with a for loop of c rounds, print the c positions a, a + d, a + 2d, ... on one line, separated by single spaces

import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read

# yahan likho: for every x from 1 to n, reverse the bits of a copy of x with % 2 and / 2;
# count the x whose reverse equals x, then print the count

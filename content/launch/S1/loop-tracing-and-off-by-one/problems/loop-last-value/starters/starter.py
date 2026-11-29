import sys

data = sys.stdin.read().split()
a, b, k = int(data[0]), int(data[1]), int(data[2])   # a, b and k are already read

# yahan likho: run for (i = a; i < b; i += k), count the rounds and remember the last i inside the body;
# print the count and the last i, or the count 0 and NONE

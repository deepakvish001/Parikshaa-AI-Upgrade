import sys

data = sys.stdin.read().split()
a = int(data[0])   # the first ticket number is already read
b = int(data[1])   # the last ticket number is already read
k = int(data[2])   # the lucky number is already read

# yahan likho: use a for loop over every ticket number from a to b and count the ones divisible by k; print the count

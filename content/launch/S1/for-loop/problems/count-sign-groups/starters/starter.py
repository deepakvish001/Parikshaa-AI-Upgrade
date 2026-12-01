import sys

data = sys.stdin.read().split()
n = int(data[0])   # how many score changes; the changes themselves are data[1] to data[n]

# yahan likho: with a for loop take each change (x = int(data[i])), count how many are positive, negative and zero, then print the 3 counts on one line in that order

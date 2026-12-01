import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read; the results are int(data[1]), int(data[2]), ..., int(data[n])

# yahan likho: take day 1 as both the smallest and the largest so far, then use a for loop over days 2 to n
# to update them; print the smallest and the largest on one line, separated by a space

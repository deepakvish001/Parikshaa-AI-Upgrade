import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read; the values are int(data[1]), int(data[2]), ..., int(data[n])

# yahan likho: take the value of day 1 as the best so far, then use a while loop over days 2 to n;
# keep the best value and the first day it appears, and print them as "best day"

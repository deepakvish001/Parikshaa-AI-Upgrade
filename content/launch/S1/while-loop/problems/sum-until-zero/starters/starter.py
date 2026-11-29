import sys

tokens = iter(sys.stdin.read().split())   # all the numbers of the input, in order
# int(next(tokens)) gives you the next number. The read loop is your job.
total = 0   # the sum of the numbers before the 0
count = 0   # how many numbers came before the 0

# yahan likho: read numbers in a while loop until you read the 0; add and count every number before it (not the 0), then print total and count

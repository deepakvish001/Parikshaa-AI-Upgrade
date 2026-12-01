import sys

tokens = iter(sys.stdin.read().split())   # all the numbers of the input, in order
# int(next(tokens)) gives you the next number. The read loop is your job.
total = 0   # the sum of the trips before 1000001
count = 0   # how many trips came before 1000001
# lo and hi (the smallest and the biggest trip): start them from the first trip

# yahan likho: read the first trip and start lo and hi from it; then, while x is not 1000001, add x to total, count it, update lo and hi, and read the next x; print lo, hi and total / count with exactly 2 decimals

import sys

data = sys.stdin.read().split()
n = int(data[0])   # the club number is already read

# yahan likho: count the digits k of n on a copy; then, on a fresh copy, add each digit to the power k (multiply in a loop, no pow); print YES if the total equals n, else NO

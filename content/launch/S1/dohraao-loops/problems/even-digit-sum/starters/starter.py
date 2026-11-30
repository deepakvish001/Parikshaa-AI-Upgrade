import sys

data = sys.stdin.read().split()
n = int(data[0])   # the bill number is already read

# yahan likho: add up only the even digits of n (0, 2, 4, 6, 8) with a while loop: n % 10 gives the last digit, n // 10 drops it; print the sum

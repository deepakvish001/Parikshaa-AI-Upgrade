import sys

data = sys.stdin.read().split()
n = int(data[0])   # the serial number is already read

# yahan likho: take the digits from the right with n % 10 and n // 10; skip every 0; put each other digit at its place value (1, 10, 100, ...); print the new number

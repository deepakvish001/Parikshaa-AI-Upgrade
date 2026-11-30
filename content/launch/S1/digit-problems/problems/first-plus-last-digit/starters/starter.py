import sys

data = sys.stdin.read().split()
n = int(data[0])   # the ticket number is already read

# yahan likho: take the last digit with n % 10; then divide n by 10 while it still has 2 or more digits, so the first digit is left; print first + last

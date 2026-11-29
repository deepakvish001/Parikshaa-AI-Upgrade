import sys

data = sys.stdin.read().split()
n = int(data[0])   # the lamp number is already read

# yahan likho: find the biggest power p of 2 with p <= n (start p = 1, double while p <= n // 2); then while p > 0, print n // p with end="", set n = n % p and p = p // 2; end the line

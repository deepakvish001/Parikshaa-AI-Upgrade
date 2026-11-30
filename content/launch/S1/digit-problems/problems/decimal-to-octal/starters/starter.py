import sys

data = sys.stdin.read().split()
n = int(data[0])   # the fish count is already read

# yahan likho: find the biggest power p of 8 with p <= n (start p = 1, multiply by 8 while p <= n // 8); then while p > 0, print n // p with end="", set n = n % p and p = p // 8; end the line

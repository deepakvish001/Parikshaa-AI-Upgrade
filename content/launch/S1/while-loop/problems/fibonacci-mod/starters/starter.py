import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read
MOD = 1000000007

# yahan likho: keep a = F(i) and b = F(i + 1), starting at i = 0; while i < n, move both one step on
# (taking % MOD); then print a

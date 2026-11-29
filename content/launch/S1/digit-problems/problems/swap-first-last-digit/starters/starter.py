import sys

data = sys.stdin.read().split()
n = int(data[0])   # the bill number is already read

# yahan likho: count the digits k of n; make p = 10^(k-1); take first = n // p, last = n % 10 and the middle (n % p) // 10; print last * p + middle * 10 + first (a 1-digit n stays the same)

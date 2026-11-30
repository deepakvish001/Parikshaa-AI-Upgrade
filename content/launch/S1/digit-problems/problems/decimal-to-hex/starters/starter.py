import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number for the controller is already read

# yahan likho: find the biggest power p of 16 with p <= n; then each round print the digit n // p (10 to 15 as A to F), keep n % p and move p one place right (p // 16); end the line

import sys

data = sys.stdin.read().split()
n = int(data[0])
s = int(data[1])   # the heaviest crate and the wanted total are already read

# yahan likho: for a = 1..n and, inside, b = a + 1..n, work out c = s - a - b; count the pair when b < c and c <= n; print the count

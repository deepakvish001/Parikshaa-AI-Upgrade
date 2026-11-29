import sys

data = sys.stdin.read().split()
n = int(data[0])   # the old gate code is already read

# yahan likho: try m = n + 1, n + 2, ...; for each m set is_prime = True, try d = 2, 3, ... while d * d <= m and break at the first divisor; break the outer loop at the first prime m; print m

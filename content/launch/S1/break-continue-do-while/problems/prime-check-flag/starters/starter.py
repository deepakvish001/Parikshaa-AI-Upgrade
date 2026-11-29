import sys

data = sys.stdin.read().split()
n = int(data[0])   # the locker code is already read

# yahan likho: set a flag is_prime = True (but 1 is not prime); try d = 2, 3, 4, ... while d * d <= n; at the first d that divides n, set the flag to False and break; after the loop print PRIME or NOT PRIME

import sys

data = sys.stdin.read().split()
a, L = int(data[0]), int(data[1])   # a and L are already read

# yahan likho: start with k = 1 and p = a (p is a^k); with a while loop, find the smallest k with
# a^k > L; check p <= L // a before you multiply, so p * a never goes past L; then print k

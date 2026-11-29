import sys

data = sys.stdin.read().split()
n, k, s, e = (int(v) for v in data[:4])   # n stations, k stations per zone, the start s and the end e are already read

# yahan likho: print the fare: 0 if s == e, else 10 + 15 for every zone boundary crossed (it can pass 2^31 - 1)

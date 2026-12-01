import sys

data = sys.stdin.read().split()
s, d, t = (int(v) for v in data[:3])   # the money now s, the daily saving d and the target t are already read

# yahan likho: count the days: while the money is below t, add d and count 1 day; then print the count (0 if s already reaches t)

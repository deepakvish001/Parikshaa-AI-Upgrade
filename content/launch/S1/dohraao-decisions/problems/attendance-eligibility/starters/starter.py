import sys

data = sys.stdin.read().split()
a, t, f = int(data[0]), int(data[1]), int(data[2])   # classes attended, total classes and the medical flag are already read

# yahan likho: check at least 75%, or at least 60% with f = 1, using whole numbers only; print ALLOWED or DETAINED

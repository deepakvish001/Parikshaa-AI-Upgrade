import sys

# Brute force: build a new list from slices: everything after the first value, then the first.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, a[1:] + a[:1])))

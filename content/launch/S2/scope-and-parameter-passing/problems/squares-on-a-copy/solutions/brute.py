import sys

# Brute force: no function at all. Print a, then each square computed on the fly, then a.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, a)))
print(" ".join(str(x * x) for x in a))
print(" ".join(map(str, a)))

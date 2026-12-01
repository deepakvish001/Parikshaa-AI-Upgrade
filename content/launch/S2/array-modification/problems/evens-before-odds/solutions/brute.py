import sys

# Brute force: two list comprehensions, joined.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
print(" ".join(map(str, [x for x in a if x % 2 == 0] + [x for x in a if x % 2 == 1])))

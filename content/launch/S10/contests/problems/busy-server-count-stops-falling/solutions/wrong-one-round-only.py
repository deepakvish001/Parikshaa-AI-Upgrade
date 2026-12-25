import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
to = data[1:]
a = len(set(to))
print(0 if a == n else 1, a)

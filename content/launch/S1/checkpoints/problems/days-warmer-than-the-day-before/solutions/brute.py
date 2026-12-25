import sys


d = sys.stdin.read().split()
t = list(map(int, d[1:]))
print(sum(1 for a, b in zip(t, t[1:]) if b > a))

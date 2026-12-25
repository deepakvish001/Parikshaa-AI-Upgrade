import sys
a = list(map(int, sys.stdin.read().split()))[1:]
top = max(a)
print(top, a.count(top))

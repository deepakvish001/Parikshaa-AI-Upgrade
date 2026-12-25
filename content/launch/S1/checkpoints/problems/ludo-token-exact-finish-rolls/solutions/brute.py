import sys


d = list(map(int, sys.stdin.read().split()))
path = [0]
for r in d[1:]:
    nxt = path[-1] + r
    path.append(nxt if nxt in range(31) else path[-1])
print(path[-1])

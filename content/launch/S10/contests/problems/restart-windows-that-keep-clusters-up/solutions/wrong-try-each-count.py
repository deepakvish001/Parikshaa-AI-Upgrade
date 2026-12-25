import sys

data = list(map(int, sys.stdin.read().split()))
c, k = data[0], data[1]
pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(c)]
if any(s == h for s, h in pairs):
    print(-1)
else:
    total = sum(s for s, h in pairs)
    t = 1
    while t * k < total or any(t * (s - h) < s for s, h in pairs):
        t += 1
    print(t)

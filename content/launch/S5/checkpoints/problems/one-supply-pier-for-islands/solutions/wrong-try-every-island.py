import sys


data = list(map(int, sys.stdin.read().split()))
n = data[0]
pos = data[1:1 + n]
people = data[1 + n:]
best = None
for p in pos:
    total = 0
    for i in range(n):
        total += people[i] * abs(pos[i] - p)
    if best is None or (total, p) < best:
        best = (total, p)
print(best[1], best[0])

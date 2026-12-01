# From every start day, walks forward while each count is bigger than the one before,
# and keeps the longest walk. About n * n steps in the worst case.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:n + 1]]
best = 0
for s in range(n):
    e = s
    while e + 1 < n and a[e + 1] > a[e]:
        e += 1
    best = max(best, e - s + 1)
print(best)

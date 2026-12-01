import sys

# Mistake: starts with an empty map instead of {0: -1}. A zero stretch that begins on day 1
# (a prefix whose total is 0) has no earlier equal total to pair with, so it is never seen.
data = sys.stdin.buffer.read().split()
n = int(data[0])
first = {}
pre = 0
best = 0
for i in range(n):
    pre += int(data[1 + i])
    if pre in first:
        best = max(best, i - first[pre])
    else:
        first[pre] = i
print(best)

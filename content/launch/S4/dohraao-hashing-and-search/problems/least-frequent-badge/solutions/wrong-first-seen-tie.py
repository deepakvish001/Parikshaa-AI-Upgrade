import sys

# Mistake: on a tie it keeps the badge met first in the log, not the smaller badge number.
data = sys.stdin.buffer.read().split()
n = int(data[0])
seen = {}
for x in data[1:1 + n]:
    b = int(x)
    seen[b] = seen.get(b, 0) + 1
best, best_count = 0, n + 1
for b, c in seen.items():  # dict order = order of first appearance
    if c < best_count:
        best, best_count = b, c
print(best, best_count)

import sys
from itertools import groupby

# Plainly correct: let groupby cut the heights into stretches of equal values,
# and keep the first stretch of the greatest length.
data = sys.stdin.read().split()
n = int(data[0])
h = data[1:1 + n]
best_len, best_start, pos = 0, 0, 1
for _, group in groupby(h):
    size = len(list(group))
    if size > best_len:
        best_len, best_start = size, pos
    pos += size
print(best_len, best_start)

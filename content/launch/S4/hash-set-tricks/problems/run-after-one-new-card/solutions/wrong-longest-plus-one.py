import sys

# Bug: only ever extends the longest chain by 1. It forgets that the new card can fill a single
# missing number and join 2 chains into 1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
have = set(int(v) for v in data[1:1 + n])
best = 0
for x in have:
    if x - 1 not in have:
        y = x
        while y + 1 in have:
            y += 1
        best = max(best, y - x + 1)
print(best + 1)

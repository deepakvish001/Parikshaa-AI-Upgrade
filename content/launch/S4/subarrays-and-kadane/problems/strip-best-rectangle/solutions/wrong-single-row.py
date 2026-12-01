import sys

# Bug: thinks the best block is always 1 row high, so it runs Kadane on each row alone and
# never tries a block that is 2 or more rows tall.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
best = None
for i in range(n):
    row = [int(x) for x in data[2 + i * m:2 + (i + 1) * m]]
    cur = 0
    for j, x in enumerate(row):
        cur = cur + x if (j > 0 and cur > 0) else x
        if best is None or cur > best:
            best = cur
print(best)

import sys

# Bug: extends the stretches that ended the day before, but never starts the new stretch of
# day r alone (it only does that for day 0). A day whose own code appears nowhere else is lost.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
cur = [a[0]]
seen = set(cur)
for r in range(1, n):
    v = a[r]
    nxt = []
    for x in cur:
        y = x | v
        if not nxt or y != nxt[-1]:
            nxt.append(y)
    cur = nxt
    seen.update(cur)
print(len(seen))

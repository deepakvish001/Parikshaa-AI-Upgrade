import sys

# Bug: shrinks while the total is >= S (the shortest-window habit), recording the window just
# before it drops the left day. Once the total reaches S it throws away the left days, so the
# zeros that should stay at the ends of the block are lost.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = -1
l = 0
s = 0
for r in range(n):
    s += a[r]
    while l <= r and s >= S:
        if s == S and r - l + 1 > best:
            best = r - l + 1
        s -= a[l]
        l += 1
print(best)

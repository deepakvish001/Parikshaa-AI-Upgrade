import sys

# Brute force: every path is a choice of left (0) or right (1) on each of the r - 1 steps down,
# so the paths are exactly the bitmasks 0 .. 2^(r-1) - 1. Walk each one and check its sum.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    r, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    tri = []
    for i in range(1, r + 1):
        tri.append([int(x) for x in data[pos:pos + i]])
        pos += i
    count = 0
    for mask in range(1 << (r - 1)):
        col = 0
        total = tri[0][0]
        for row in range(1, r):
            if mask >> (row - 1) & 1:
                col += 1
            total += tri[row][col]
        if total == s:
            count += 1
    out.append(str(count))
print("\n".join(out))

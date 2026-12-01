import sys

# Plainly correct: apply every update to every shelf of its range, one shelf at a time, then add
# up the shelves of every question one by one.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
stock = [0] + [int(v) for v in data[3:3 + n]]
pos = 3 + n
for _ in range(m):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    for i in range(l, r + 1):
        stock[i] += x
out = []
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = 0
    for i in range(l, r + 1):
        total += stock[i]
    out.append(total)
print("\n".join(map(str, out)))

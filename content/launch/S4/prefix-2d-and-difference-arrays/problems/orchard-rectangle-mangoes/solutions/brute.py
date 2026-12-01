import sys

# Plainly correct: for every query, walk over every cell of the rectangle and add it.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
pos = 3
a = []
for _ in range(n):
    a.append([int(x) for x in data[pos:pos + m]])
    pos += m
out = []
for _ in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    total = 0
    for i in range(r1 - 1, r2):
        for j in range(c1 - 1, c2):
            total += a[i][j]
    out.append(total)
print("\n".join(map(str, out)))

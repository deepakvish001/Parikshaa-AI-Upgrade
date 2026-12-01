import sys

# Plainly correct: lay every sheet cell by cell, adding 1 to each cell it covers, then count.
data = sys.stdin.read().split()
n, m, k, t = int(data[0]), int(data[1]), int(data[2]), int(data[3])
yard = [[0] * m for _ in range(n)]
pos = 4
for _ in range(k):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    for r in range(r1 - 1, r2):
        row = yard[r]
        for c in range(c1 - 1, c2):
            row[c] += 1
exact = sum(row.count(t) for row in yard)
covered = sum(m - row.count(0) for row in yard)
print(exact, covered)

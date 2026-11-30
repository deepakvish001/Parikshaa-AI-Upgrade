import sys

# Plainly correct: paint every tile of every throw, then add up every tile of every question.
data = sys.stdin.read().split()
n, m, k, q = (int(x) for x in data[:4])
wall = [[0] * (m + 1) for _ in range(n + 1)]
pos = 4
for _ in range(k):
    r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
    pos += 5
    for i in range(r1, r2 + 1):
        for j in range(c1, c2 + 1):
            wall[i][j] += v
out = []
for _ in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    total = 0
    for i in range(r1, r2 + 1):
        for j in range(c1, c2 + 1):
            total += wall[i][j]
    out.append(total)
print("\n".join(map(str, out)))

import sys

# Plainly correct: lay every carpet tile by tile, adding v to each tile it covers.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
floor = [[0] * (m + 1) for _ in range(n + 1)]
pos = 3
for _ in range(k):
    r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
    pos += 5
    for r in range(r1, r2 + 1):
        for c in range(c1, c2 + 1):
            floor[r][c] += v
print("\n".join(" ".join(str(floor[r][c]) for c in range(1, m + 1)) for r in range(1, n + 1)))

import sys

# Bug: marks only 3 corners of each carpet. It forgets D[r2 + 1][c2 + 1] += v, so the 2 minus
# marks both cancel the tiles below and to the right of the carpet, and those tiles end up
# v too thin (often negative).
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
D = [[0] * (m + 2) for _ in range(n + 2)]
pos = 3
for _ in range(k):
    r1, c1, r2, c2, v = map(int, data[pos:pos + 5])
    pos += 5
    D[r1][c1] += v
    D[r1][c2 + 1] -= v
    D[r2 + 1][c1] -= v
out = []
for i in range(1, n + 1):
    row, up = D[i], D[i - 1]
    for j in range(1, m + 1):
        row[j] += row[j - 1] + up[j] - up[j - 1]
    out.append(" ".join(map(str, row[1:m + 1])))
sys.stdout.write("\n".join(out) + "\n")

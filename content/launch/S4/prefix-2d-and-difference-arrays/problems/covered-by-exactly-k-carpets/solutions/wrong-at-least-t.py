import sys
from itertools import accumulate
from operator import add

# Bug: counts the cells under at least t sheets (count >= t) instead of exactly t.
data = sys.stdin.buffer.read().split()
n, m, k, t = int(data[0]), int(data[1]), int(data[2]), int(data[3])
D = [[0] * (m + 2) for _ in range(n + 2)]
pos = 4
for _ in range(k):
    r1, c1, r2, c2 = map(int, data[pos:pos + 4])
    pos += 4
    D[r1][c1] += 1
    D[r1][c2 + 1] -= 1
    D[r2 + 1][c1] -= 1
    D[r2 + 1][c2 + 1] += 1
exact = 0
covered = 0
for i in range(1, n + 1):
    D[i] = list(map(add, accumulate(D[i]), D[i - 1]))
    cells = D[i][1:m + 1]
    exact += sum(1 for x in cells if x >= t)
    covered += m - cells.count(0)
print(exact, covered)

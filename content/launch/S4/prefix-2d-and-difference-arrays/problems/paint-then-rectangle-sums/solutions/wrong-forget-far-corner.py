import sys
from itertools import accumulate
from operator import add

# Bug: a throw puts only 3 marks in the difference grid and forgets D[r2 + 1][c2 + 1] += v.
# The 2 minus marks then both cancel the region below and to the right of the rectangle, so
# that region ends with -v on every tile.
data = sys.stdin.buffer.read().split()
n, m, k, q = (int(x) for x in data[:4])
D = [[0] * (m + 2) for _ in range(n + 2)]
pos = 4
for _ in range(k):
    r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
    pos += 5
    D[r1][c1] += v
    D[r1][c2 + 1] -= v
    D[r2 + 1][c1] -= v
g = [[0] * (m + 1)]
P = [[0] * (m + 1)]
for i in range(1, n + 1):
    g.append(list(map(add, accumulate(D[i][:m + 1]), g[i - 1])))
    P.append(list(map(add, accumulate(g[i]), P[i - 1])))
out = []
for _ in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    out.append(P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")

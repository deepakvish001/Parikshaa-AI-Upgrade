import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, K, walls = A[1], A[2], A[3], A[4]
g = [["#" if rng.randrange(100) < walls else "." for _ in range(C)] for _ in range(R)]
s, t = rng.sample(range(R * C), 2)
if len(A) > 5:
    s, t = 0, R * C - 1
g[s // C][s % C] = "S"
g[t // C][t % C] = "T"
if len(A) > 5:
    if R > 1:
        g[R - 2][C - 1] = "#"
    g[R - 1][C - 2] = "#"
print(R, C, K)
for row in g:
    print("".join(row))

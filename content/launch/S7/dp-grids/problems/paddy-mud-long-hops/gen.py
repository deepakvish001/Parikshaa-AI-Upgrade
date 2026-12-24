import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, jump, mud = A[1], A[2], A[3], A[4]
print(n, m, jump)
g = [["#" if rng.randrange(100) < mud else "." for _ in range(m)] for _ in range(n)]
if mud < 100 and A[0] % 7:
    g[0][0] = g[n - 1][m - 1] = "."
for r in g:
    print("".join(r))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
g = [["."] * n for _ in range(n)]
for r in range(n):
    for c in range(n):
        if kind == "random":
            g[r][c] = rng.choice("./\\")
        elif kind == "sparse":
            g[r][c] = rng.choice(".........../\\")
        elif kind == "dense":
            g[r][c] = rng.choice("/\\")
        elif kind == "slash":
            g[r][c] = "/"
        elif kind == "back":
            g[r][c] = "\\"
        elif kind == "diamond":
            g[r][c] = "/\\"[(r + c) % 2]
        elif kind == "cross":
            g[r][c] = "\\/"[(r + c) % 2]
        elif kind == "stripes":
            g[r][c] = "/" if r % 2 == 0 else "\\"
        elif kind == "half":
            g[r][c] = "." if r < n // 2 else "/\\"[(r + c) % 2]
print(n)
for row in g:
    print("".join(row))

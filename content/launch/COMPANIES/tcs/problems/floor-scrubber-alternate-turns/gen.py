import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
def cell(p):
    return "#" if rng.random() < p else "."
if kind == "open":
    g = [["."] * c for _ in range(r)]
elif kind == "full":
    g = [["#"] * c for _ in range(r)]
elif kind == "few":
    g = [[cell(0.08) for _ in range(c)] for _ in range(r)]
elif kind == "some":
    g = [[cell(0.22) for _ in range(c)] for _ in range(r)]
elif kind == "dense":
    g = [[cell(0.45) for _ in range(c)] for _ in range(r)]
elif kind == "stripes":
    g = [["#" if i % 2 == 1 and j != (c - 1 if i % 4 == 1 else 0) else "." for j in range(c)] for i in range(r)]
else:
    g = [[cell(0.0001) for _ in range(c)] for _ in range(r)]
g[0][0] = "."
print(r, c)
for row in g:
    print("".join(row))

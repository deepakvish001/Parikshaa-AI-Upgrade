import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
top = 2 if kind.endswith("2") else 1000000
kind = kind.rstrip("2")
line = [rng.randint(0, top) for _ in range(r + c)]
if kind == "same":
    line = [line[0]] * (r + c)
g = [[line[j - i + r] for j in range(c)] for i in range(r)]
def spoil(i, j):
    g[i][j] = (g[i][j] + 1) % 1000001
if kind == "any":
    for row in g:
        for j in range(c):
            row[j] = rng.randint(0, top)
elif kind == "back":
    g = [[line[i + j] for j in range(c)] for i in range(r)]
elif r > 1 and c > 1:
    k = min(r, c)
    if kind == "one":
        spoil(rng.randrange(r), rng.randrange(c))
    elif kind == "left":
        s = max(0, r - 1 - rng.randint(1, max(1, r // 2)))
        spoil(min(r - 1, s + 1), 1)
    elif kind == "middle":
        if k > 2:
            spoil(k // 2, k // 2)
        else:
            spoil(1, 1)
    elif kind == "far":
        if c > r:
            spoil(r - 1, c - 1)
        else:
            spoil(r - 1, c - 1 if r > c else c - 1)
    elif kind == "corner":
        spoil(r - 1, c - 1)
print(r, c)
for row in g:
    print(*row)

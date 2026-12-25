import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
g = [["0"] * n for _ in range(n)]
if kind == "one":
    g = [["1"] * n for _ in range(n)]
elif kind == "checker":
    g = [[str((i + j) % 2) for j in range(n)] for i in range(n)]
elif kind == "noise":
    g = [[rng.choice("01") for _ in range(n)] for _ in range(n)]
elif kind == "dot":
    g[rng.randrange(n)][rng.randrange(n)] = "1"
elif kind == "inside":
    for i in range(1, n - 1):
        for j in range(1, n - 1):
            g[i][j] = "1"
elif kind == "tiles":
    t = max(1, n // rng.choice([2, 4, 8]))
    colour = {}
    for i in range(n):
        for j in range(n):
            g[i][j] = colour.setdefault((i // t, j // t), rng.choice("01"))
elif kind == "split":

    def fill(r, c, s):
        if s == 1 or rng.random() < (0.35 if s < n else 0):
            v = rng.choice("01")
            for i in range(r, r + s):
                for j in range(c, c + s):
                    g[i][j] = v
            return
        h = s // 2
        for dr, dc in ((0, 0), (0, h), (h, 0), (h, h)):
            fill(r + dr, c + dc, h)

    fill(0, 0, n)
else:
    for i in range(n):
        for j in range(n):
            g[i][j] = "1" if j > i else "0"
print(n)
for row in g:
    print("".join(row))

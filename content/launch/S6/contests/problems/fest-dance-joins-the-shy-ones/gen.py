import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
g = [["."] * c for _ in range(r)]
if kind == "random":
    g = [[rng.choice("..D11122223334") for _ in range(c)] for _ in range(r)]
elif kind == "easy":
    for i in range(r):
        for j in range(c):
            x = rng.random()
            g[i][j] = "D" if x < 0.05 else ("1" if x < 0.55 else ("2" if x < 0.9 else "."))
elif kind == "nodance":
    g = [[rng.choice(".1234") for _ in range(c)] for _ in range(r)]
elif kind == "alld":
    g = [["D"] * c for _ in range(r)]
elif kind == "twos":
    g = [["2"] * c for _ in range(r)]
    for i in range(min(r, c)):
        if rng.random() < 0.95:
            g[i][i] = "D"
elif kind == "snake":
    # one long corridor, the dancer at its far end
    for i in range(r):
        if i % 2 == 0:
            g[i] = ["1"] * c
        else:
            g[i][c - 1 if i % 4 == 1 else 0] = "1"
    last = r - 1 if (r - 1) % 2 == 0 else r - 2
    g[last][c - 1 if (last // 2) % 2 == 0 else 0] = "D"
elif kind == "ladder":
    # D on the top row and left column, every other student needs two
    g = [["2"] * c for _ in range(r)]
    g[0] = ["D"] * c
    for i in range(r):
        g[i][0] = "D"
elif kind == "four":
    g = [["D" if (i + j) % 2 == 0 else "4" for j in range(c)] for i in range(r)]
print(r, c)
for row in g:
    print("".join(row))

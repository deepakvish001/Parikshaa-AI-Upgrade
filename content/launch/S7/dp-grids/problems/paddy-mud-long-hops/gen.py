import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   bands: a slanting mud band just narrow enough to hop over
#   cut: the same band one wider, so there is no way
#   steps: hops of one patch only
#   strip: one row where any hop length is allowed
#   dense: mostly mud with the longest hop
if isinstance(A[1], str):
    mode = A[1]
    n = m = 800
    jump = rng.randint(5, 9)
    g = [["."] * m for _ in range(n)]
    if mode in ("bands", "cut"):
        wide = jump - 1 if mode == "bands" else jump
        start = rng.randint(100, 600)
        for i in range(n):
            for j in range(m):
                if start <= i + j < start + wide:
                    g[i][j] = "#"
    elif mode == "steps":
        jump = 1
        for _ in range(200):
            g[rng.randrange(1, n)][rng.randrange(1, m - 1)] = "#"
    elif mode == "strip":
        n, jump = 1, 800
        g = [["."] * m]
    else:
        jump = 800
        g = [["#" if rng.random() < 0.6 else "." for _ in range(m)] for _ in range(n)]
        g[0][0] = g[n - 1][m - 1] = "."
    print(n, m, jump)
    for row in g:
        print("".join(row))
    sys.exit()

n, m, jump, mud = A[1], A[2], A[3], A[4]
print(n, m, jump)
g = [["#" if rng.randrange(100) < mud else "." for _ in range(m)] for _ in range(n)]
if mud < 100 and A[0] % 7:
    g[0][0] = g[n - 1][m - 1] = "."
for r in g:
    print("".join(r))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
R = C = size
K = rng.randint(1, 4)
g = [rng.randint(1, 3) for _ in range(K)]
if kind in ("random", "open", "dense", "corner", "alt"):
    if kind == "random":
        R, C = rng.randint(1, size), rng.randint(1, size)
    if R * C < 2:
        C = 2
    p = {"random": 0.2, "open": 0.0, "dense": 0.4, "corner": 0.05, "alt": 0.12}[kind]
    if kind == "alt":
        g = [1, 2] if rng.random() < 0.5 else [2, 3, 1]
    G = [["#" if rng.random() < p else "." for _ in range(C)] for _ in range(R)]
    cells = rng.sample(range(R * C), 2)
    if kind == "corner":
        cells = [0, R * C - 1]
elif kind == "line":
    R, C = 1, max(2, size)
    G = [["." for _ in range(C)]]
    cells = [0, rng.randint(1, C - 1)]
elif kind == "full3":
    g = [3, 3, 3, 3]
    G = [["."] * C for _ in range(R)]
    cells = [0, R * C - 1]
else:
    g = [1] if kind == "snake" else [1, 1, 1, 1]
    G = [["."] * C for _ in range(R)]
    for r in range(1, R, 2):
        G[r] = ["#"] * C
        G[r][C - 1 if (r // 2) % 2 == 0 else 0] = "."
    last = R - 1 if (R - 1) % 2 == 0 else R - 2
    cells = [0, last * C + (C - 1 if (last // 2) % 2 == 0 else 0)]
s, t = cells
G[s // C][s % C] = "S"
G[t // C][t % C] = "T"
print(R, C, len(g))
print(*g)
for row in G:
    print("".join(row))

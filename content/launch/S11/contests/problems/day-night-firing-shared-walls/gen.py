import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind, top = A[1], A[2], A[3], A[4]
n = R * C
def table(rows, cols, lo, hi):
    return [[rng.randint(lo, hi) for _ in range(cols)] for _ in range(rows)]
day = table(R, C, 0, top)
night = table(R, C, 0, top)
right = table(R, C - 1, 0, top)
down = table(R - 1, C, 0, top)
corner = table(R - 1, C - 1, 0, top)
if kind == "walls":
    day = table(R, C, 0, max(1, top // 10))
    night = table(R, C, 0, max(1, top // 10))
    right = table(R, C - 1, top // 2, top)
    down = table(R - 1, C, top // 2, top)
    corner = table(R - 1, C - 1, 0, max(1, top // 10))
elif kind == "corners":
    right = table(R, C - 1, 0, max(1, top // 10))
    down = table(R - 1, C, 0, max(1, top // 10))
    corner = table(R - 1, C - 1, top // 2, top)
elif kind == "cheapday":
    day = table(R, C, 0, 0)
    night = table(R, C, top // 2, top)
elif kind == "full":
    day = table(R, C, top, top)
    night = table(R, C, top, top)
    right = table(R, C - 1, top, top)
    down = table(R - 1, C, top, top)
    corner = table(R - 1, C - 1, top, top)
elif kind == "pins":
    day = [[0 if rng.random() < 0.15 else top // 2 for _ in range(C)] for _ in range(R)]
    night = [[0 if rng.random() < 0.15 else top // 2 for _ in range(C)] for _ in range(R)]
    right = table(R, C - 1, top // 20, top // 8)
    down = table(R - 1, C, top // 20, top // 8)
    corner = table(R - 1, C - 1, 0, top // 20)
elif kind == "ends":
    day = [[top if j == 0 else 0 if j == C - 1 else top // 2 for j in range(C)] for i in range(R)]
    night = [[0 if j == 0 else top if j == C - 1 else top // 2 for j in range(C)] for i in range(R)]
print(R, C)
for t in (day, night, right, down, corner):
    for row in t:
        print(*row)

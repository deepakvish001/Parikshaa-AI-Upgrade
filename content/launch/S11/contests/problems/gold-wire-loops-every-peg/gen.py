import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

rows, cols, kind = A[1], A[2], A[3]
R, C = rows, cols
board = [["."] * C for _ in range(R)]
def price(hi):
    return rng.randint(0, hi)
top = 1000
if kind == "small":
    top = 5
elif kind == "ties":
    top = 1
elif kind == "equal":
    top = 0
elif kind == "holes":
    top = 9
    for r in range(R):
        for c in range(C):
            if rng.randrange(7) == 0:
                board[r][c] = "#"
elif kind in ("blocks", "bigblocks"):
    for r in range(0, R - 1, 2):
        for c in range(0, C - 1, 2):
            if rng.randrange(6) == 0:
                for x in (r, r + 1):
                    for y in (c, c + 1):
                        board[x][y] = "#"
    if R % 2:
        board[R - 1] = ["#"] * C
    if C % 2:
        for row in board:
            row[C - 1] = "#"
elif kind == "frame":
    top = 20
    for r in range(1, R - 1):
        for c in range(1, C - 1):
            board[r][c] = "#"
elif kind == "unbalanced":
    board[0][0] = "#"
    if (R * C) % 2 == 0:
        board[0][1] = "#"
        board[1][0] = "#"
elif kind == "empty":
    board = [["#"] * C for _ in range(R)]
across = [[price(top) for _ in range(C - 1)] for _ in range(R)]
down = [[price(top) for _ in range(C)] for _ in range(R - 1)]
if kind == "dear":
    across = [[rng.randint(990, 1000) for _ in range(C - 1)] for _ in range(R)]
    down = [[rng.randint(990, 1000) for _ in range(C)] for _ in range(R - 1)]
if kind == "trap":
    across = [[0 if c % 2 else rng.randint(500, 1000) for c in range(C - 1)] for r in range(R)]
    down = [[0 if r % 2 else rng.randint(500, 1000) for c in range(C)] for r in range(R - 1)]
print(R, C)
for row in board:
    print("".join(row))
for row in across:
    print(*row)
for row in down:
    print(*row)

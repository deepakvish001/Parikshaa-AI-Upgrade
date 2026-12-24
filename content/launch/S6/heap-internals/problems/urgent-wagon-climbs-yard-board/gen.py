import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, spread, mode = A[1], A[2], A[3]
board = [0] * n
board[0] = rng.randint(2, spread)
for i in range(1, n):
    board[i] = board[(i - 1) // 2] + rng.randint(0, 3)
if mode == "top":
    x = 1
elif mode == "low":
    x = 10**9
else:
    x = rng.choice(board) if rng.random() < 0.5 else rng.randint(1, max(board) + 1)
print(n, x)
print(*board)

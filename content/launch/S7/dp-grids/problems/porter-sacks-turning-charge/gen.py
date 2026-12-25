import random
import sys

# Args: seed n m turn hi
#   or: seed mode n m ... (anti modes):
#   stair n m turn: a free staircase that turns at every step among crowded squares
#   close n m turn: tiny costs and a tiny turn charge, so dearer arrivals often pay off
#   lure n m turn: a free first row that ends in a crowded last column
#   heavy n m turn: the largest costs everywhere
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m, turn = A[1:5]
    print(n, m, turn)
    for i in range(n):
        if mode == "stair":
            row = [0 if j - i in (0, 1) else rng.randint(900, 1000) for j in range(m)]
        elif mode == "close":
            row = arr(m, 0, 3)
        elif mode == "lure":
            if i == 0:
                row = [0] * (m - 1) + [1000]
            elif i == n - 1:
                row = arr(m, 1, 2)
            else:
                row = [rng.randint(1, 2) if j == 0 else 1000 for j in range(m)]
        else:
            row = [1000] * m
        print(*row)
    sys.exit()

n, m, turn, hi = A[1], A[2], A[3], A[4]
print(n, m, turn)
for i in range(n):
    print(*arr(m, 0, hi))

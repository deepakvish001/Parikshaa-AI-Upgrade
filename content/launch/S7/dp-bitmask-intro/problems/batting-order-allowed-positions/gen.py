import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed stairs n | seed hall n g | seed groups n g | seed ring n | seed notown n  (or: seed n percent)
if isinstance(A[1], str):
    mode = A[1]
    n = A[2]
    if mode == "stairs":  # player i accepts positions 0..i: exactly one order
        can = [[j <= i for j in range(n)] for i in range(n)]
    elif mode == "hall":  # g + 1 players want the same g positions: no order
        g = A[3]
        can = [[j < g if i <= g else True for j in range(n)] for i in range(n)]
    elif mode == "groups":  # two teams, each keeps to its own positions
        g = A[3]
        can = [[(i < g) == (j < g) for j in range(n)] for i in range(n)]
    elif mode == "ring":  # each player accepts two neighbouring positions
        can = [[j == i or j == (i + 1) % n for j in range(n)] for i in range(n)]
    else:  # notown: everything except the own number
        can = [[i != j for j in range(n)] for i in range(n)]
    rng.shuffle(can)
    print(n)
    for row in can:
        print("".join("1" if c else "0" for c in row))
    sys.exit(0)

n, percent = A[1], A[2]
print(n)
for _ in range(n):
    print("".join("1" if rng.randrange(100) < percent else "0" for _ in range(n)))

import sys
from itertools import combinations

# Plainly correct for tiny boards (n <= 4): try repainting 0 squares, then every set of 1 square,
# then every set of 2, and so on; the first set that makes the board equal to its quarter turn
# gives the answer.
data = sys.stdin.read().split()
n = int(data[0])
g = [list(row) for row in data[1:1 + n]]
cells = [(i, j) for i in range(n) for j in range(n)]


def symmetric(b):
    return all(b[i][j] == b[n - 1 - j][i] for i in range(n) for j in range(n))


def flip(b, chosen):
    for i, j in chosen:
        b[i][j] = "1" if b[i][j] == "0" else "0"


for k in range(len(cells) + 1):
    done = False
    for chosen in combinations(cells, k):
        flip(g, chosen)
        if symmetric(g):
            done = True
        flip(g, chosen)
        if done:
            break
    if done:
        print(k)
        break

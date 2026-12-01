import sys
from itertools import product

# Brute force: fill the tray one whole row at a time. A row is any choice of c digits
# 1..9 with the right row total; after the last row, check every column total.
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
row_need = [int(x) for x in data[2:2 + r]]
col_need = [int(x) for x in data[2 + r:2 + r + c]]
rows_ok = [[t for t in product(range(1, 10), repeat=c) if sum(t) == row_need[i]] for i in range(r)]


def go(i, cols):
    if i == r:
        return 1 if list(cols) == col_need else 0
    return sum(go(i + 1, tuple(a + b for a, b in zip(cols, t))) for t in rows_ok[i])


print(go(0, tuple([0] * c)))

import sys
from itertools import product

# Brute force: try every way to give each row a column (n^n ways), then check the whole board.
data = sys.stdin.read().split()
n = int(data[0])
grid = data[1:1 + n]
count = 0
for cols in product(range(n), repeat=n):
    ok = True
    for r in range(n):
        if grid[r][cols[r]] == '#':
            ok = False
            break
    if ok:
        for r1 in range(n):
            for r2 in range(r1 + 1, n):
                c1, c2 = cols[r1], cols[r2]
                if c1 == c2 or abs(c1 - c2) == r2 - r1:
                    ok = False
                    break
            if not ok:
                break
    if ok:
        count += 1
print(count)

import sys
from itertools import permutations

# Brute force: try every order of the words, give the j-th word to the j-th slot, and check the grid.
data = sys.stdin.read().split()
rows, cols = int(data[0]), int(data[1])
grid = [data[2 + r] for r in range(rows)]
k = int(data[2 + rows])
words = data[3 + rows:3 + rows + k]

slots = []
for dr, dc in ((0, 1), (1, 0)):
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '-':
                continue
            if 0 <= r - dr and 0 <= c - dc and grid[r - dr][c - dc] == '-':
                continue
            n = 0
            while r + dr * n < rows and c + dc * n < cols and grid[r + dr * n][c + dc * n] == '-':
                n += 1
            if n >= 2:
                slots.append([(r + dr * j, c + dc * j) for j in range(n)])

for order in permutations(words):
    cell = {}
    ok = True
    for cells, word in zip(slots, order):
        if len(cells) != len(word):
            ok = False
            break
        for pos, ch in zip(cells, word):
            if cell.setdefault(pos, ch) != ch:
                ok = False
                break
        if not ok:
            break
    if ok:
        out = [list(row) for row in grid]
        for (r, c), ch in cell.items():
            out[r][c] = ch
        print("\n".join("".join(row) for row in out))
        break

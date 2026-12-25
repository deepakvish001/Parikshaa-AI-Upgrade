import sys
from itertools import product

# Slow idea: give every slot any word of the right length (even a word already used) and check
# the whole grid only at the end. Correct, but nothing is pruned: up to 8^8 grids.
data = sys.stdin.read().split()
rows, cols = int(data[0]), int(data[1])
grid = data[2:2 + rows]
words = data[3 + rows:3 + rows + int(data[2 + rows])]

slots = []
for dr, dc in ((0, 1), (1, 0)):
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "-":
                continue
            if r - dr >= 0 and c - dc >= 0 and grid[r - dr][c - dc] == "-":
                continue
            cells = []
            rr, cc = r, c
            while rr < rows and cc < cols and grid[rr][cc] == "-":
                cells.append((rr, cc))
                rr, cc = rr + dr, cc + dc
            if len(cells) >= 2:
                slots.append(cells)

choices = [[w for w in words if len(w) == len(s)] for s in slots]
for pick in product(*choices):
    filled = {}
    ok = True
    for cells, word in zip(slots, pick):
        for cell, ch in zip(cells, word):
            if filled.setdefault(cell, ch) != ch:
                ok = False
    if ok and len(set(pick)) == len(pick):
        break

for r in range(rows):
    print("".join(filled.get((r, c), grid[r][c]) for c in range(cols)))

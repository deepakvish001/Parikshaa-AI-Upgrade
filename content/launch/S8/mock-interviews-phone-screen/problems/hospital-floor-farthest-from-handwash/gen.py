"""Args: seed r c walls stations mode
mode: mix (random walls and stations), corner (one station in the first cell),
      snake (a long winding corridor), sealed (one walled-in cell at the end),
      ties (a regular grid of stations), half (about half the cells are stations).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, walls, stations, mode = A[1], A[2], A[3], A[4], A[5]
cells = []
for i in range(r):
    for j in range(c):
        cells.append("#" if rng.randint(1, 100) <= walls else ".")
if mode == "corner":
    cells[0] = "H"
elif mode == "snake":
    # one long corridor that turns back and forth
    for i in range(1, r, 2):
        open_at = c - 1 if i % 4 == 1 else 0
        for j in range(c):
            cells[i * c + j] = "." if j == open_at else "#"
    cells[0] = "H"
elif mode == "sealed":
    # everything is open except the walls round the bottom-right cell
    cells[0] = "H"
    cells[-2] = cells[-c - 1] = "#"
    cells[-1] = "."
elif mode == "ties":
    # stations in a regular pattern, so very many cells share the largest distance
    for i in range(0, r, 4):
        for j in range(0, c, 4):
            cells[i * c + j] = "H"
elif mode == "half":
    cells = ["H" if rng.randint(1, 2) == 1 else "." for _ in range(r * c)]
else:
    for _ in range(stations):
        cells[rng.randrange(r * c)] = "H"
print(r, c)
for i in range(r):
    print("".join(cells[i * c:(i + 1) * c]))

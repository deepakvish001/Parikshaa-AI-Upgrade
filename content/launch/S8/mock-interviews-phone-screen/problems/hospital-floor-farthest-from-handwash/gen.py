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
else:
    for _ in range(stations):
        cells[rng.randrange(r * c)] = "H"
print(r, c)
for i in range(r):
    print("".join(cells[i * c:(i + 1) * c]))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, codes = A[1], A[2], A[3]
print(q)
places, row = {}, []
for i in range(q):
    if kind == "bulk":
        t = 1 if i < q * 3 // 5 else (3 if i % 10 == 0 else 2)
    else:
        t = rng.choices([1, 2, 3], [45, 30, 25])[0]
    if i == q - 1:
        t = 3
    if not row and (i == 0 or t == 3):
        t = 1
    if i == q - 2 and not row:
        t = 1
    if i == q - 1 and not row:
        t = 1
    if t == 1:
        x = rng.randint(1, codes)
        mine = places.setdefault(x, [])
        row.append((x, len(mine)))
        mine.append(len(row) - 1)
        print(1, x)
    elif t == 2:
        if row and (kind == "bulk" or rng.random() < 0.85):
            x = row[len(row) // 2 if kind == "bulk" else rng.randrange(len(row))][0]
        else:
            x = rng.randint(1, codes)
        if places.get(x):
            hole = places[x].pop()
            last = row.pop()
            if hole < len(row):
                row[hole] = last
                places[last[0]][last[1]] = hole
        print(2, x)
    else:
        print(3, rng.choice([0, len(row) - 1, rng.randrange(len(row))]))

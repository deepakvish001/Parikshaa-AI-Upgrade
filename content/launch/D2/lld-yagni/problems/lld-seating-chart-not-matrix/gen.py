import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
halls = ["a", "b"]
if kind == "large":
    names = [f"p{i}" for i in range(400)]
    sizes = [(1000000, 1000000), (1000000, 900)]
elif kind == "row":
    names = [f"p{i}" for i in range(300)]
    sizes = [(2, 1000000), (1, 400)]
else:
    names = ["ravi", "asha", "john", "meera", "zoya"]
    sizes = [(2, 3), (3, 2)]
rows = [f"hall {h} {r} {p}" for h, (r, p) in zip(halls, sizes)]
used = {h: [1] for h in halls}
while len(rows) < q - 1:
    x = rng.random()
    i = rng.randrange(2)
    h, name = halls[i], rng.choice(names)
    if x < 0.55:
        near = used[h][-20:]
        row = rng.choice(near) if kind == "large" and rng.random() < 0.6 else rng.randint(1, sizes[i][0] + 1)
        used[h].append(row)
        most = 8 if kind == "large" and rng.random() < 0.6 else sizes[i][1] + 1
        rows.append(f"seat {h} {name} {row} {rng.randint(1, most)}")
    elif x < 0.7:
        rows.append(f"where {h} {name}")
    elif x < 0.8:
        rows.append(f"leave {h} {name}")
    elif x < 0.99:
        rows.append(f"row {h} {rng.choice(used[h][-20:])}")
    else:
        rows.append(f"hall {h} {sizes[i][0]} {sizes[i][1]}")
rows.append("row a 1")
print(len(rows))
print("\n".join(rows))

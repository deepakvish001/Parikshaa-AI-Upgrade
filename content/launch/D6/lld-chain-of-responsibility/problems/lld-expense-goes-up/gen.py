import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, order, officers = [], [], []
start = 90 if kind == "long" else rng.randint(3, 6)
top = 1000000 if kind == "large" else 400


def link(low):
    above = order[order.index(low) + 1:]
    if above:
        rows.append(f"next {low} {above[0] if kind == 'long' else rng.choice(above[:3])}")


for i in range(start):
    name = f"p{i + 1}"
    order.append(name)
    if i == start - 1 and rng.random() < 0.7:
        rows.append(f"board {name} {rng.choice([2, 5, 10, 50])}")
    else:
        officers.append(name)
        rows.append(f"officer {name} {rng.randint(1, top) if kind != 'long' else rng.randint(1, 5 + 4 * i)}")
for name in list(officers):
    link(name)
while len(rows) < q - 1:
    x = rng.random()
    low = rng.choice(officers[:3] if rng.random() < 0.7 else officers)
    if x < (0.3 if kind == "away" else 0.12):
        rows.append(f"{rng.choice(['away', 'away', 'back'])} {rng.choice(officers)}")
    elif x < 0.34 and kind != "long":
        link(low)
    elif x < 0.8:
        rows.append(f"claim {low} {rng.randint(1, top) if rng.random() < 0.6 else 10 * rng.randint(1, top // 10)}")
    else:
        rows.append(f"signed {rng.choice(officers)}")
rows = rows[:q - 1]
rows.append(f"signed {officers[0]}")
print(q)
print("\n".join(rows))

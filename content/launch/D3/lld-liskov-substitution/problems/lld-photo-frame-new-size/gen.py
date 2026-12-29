import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000 if kind == "large" else 9
pool = ["wedding", "school", "team", "baby", "hall"]
rows, side = [], {}
def size(n):
    return side.get(n, 1) if rng.random() < 0.4 else rng.randint(1, top)
while len(rows) < q - 1:
    x = rng.random()
    n = rng.choice(pool)
    if not side or x < 0.1:
        s = rng.randint(1, top)
        side[n] = s
        if kind == "square" or rng.random() < 0.7:
            rows.append(f"square {n} {s}")
        else:
            rows.append(f"photo {n} {s} {rng.randint(1, top)}")
        continue
    old = rng.choice(sorted(side))
    if x < 0.4:
        v = size(old)
        rows.append(f"{rng.choice(['wide', 'high'])} {n} {old} {v}")
        side[n] = side[old]
    elif x < 0.75:
        rows.append(f"show {old}")
    else:
        rows.append(f"fit {old} {size(old)} {size(old)}")
rows.append(f"show {rng.choice(sorted(side))}")
print(len(rows))
print("\n".join(rows))

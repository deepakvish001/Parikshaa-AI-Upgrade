import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
D = [f"d{i}" for i in range(12)] if big else ["rao", "sen", "iyer"]
P = [f"p{i}" for i in range(150)] if big else ["amit", "bela", "chand", "dina", "esha", "fatima"]
rows = [f"doctor {d} {rng.randint(5, 25) if big else rng.randint(1, 4)}" for d in D]
while len(rows) < q:
    d, p, x = rng.choice(D), rng.choice(P), rng.random()
    if x < 0.22:
        rows.append(f"accept {d} {p}")
    elif x < 0.42:
        rows.append(f"move {p} {d}")
    elif x < 0.47:
        rows.append(f"release {d} {p}")
    elif x < 0.52:
        rows.append(f"leave {p}")
    elif x < (0.72 if kind == "hand" else 0.58):
        rows.append(f"hand {d} {rng.choice(D)}")
    else:
        rows.append(rng.choice([f"patients {d}", f"patients {d}", f"whose {p}"]))
print(q)
print("\n".join(rows))

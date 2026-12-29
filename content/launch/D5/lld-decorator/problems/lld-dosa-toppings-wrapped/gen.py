import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["a", "b", "c", "d", "e"]
words = ["cheese", "onion", "butter", "podi", "paneer"]
top = 1000 if kind == "large" else 60
depth, rows = {}, []
while len(rows) < q - 1:
    x, r = rng.choice(names), rng.random()
    have = sorted(depth)
    if not have or r < (0.03 if kind == "deep" else 0.12):
        if kind == "special" or rng.random() < 0.4:
            rows.append(f"special {x}")
        else:
            rows.append(f"dosa {x} {rng.choice(['plain', 'rava', 'set'])} {rng.randint(1, top)}")
        depth[x] = 0
    elif r < 0.2:
        rows.append(f"board {rng.randint(1, top)}")
    elif r < 0.6:
        y = rng.choice(have)
        if depth[y] == 20:
            continue
        if rng.random() < 0.65:
            rows.append(f"top {x} {y} {rng.choice(words)} {rng.randint(1, top)}")
        else:
            rows.append(f"family {x} {y}")
        depth[x] = depth[y] + 1
    else:
        rows.append(f"{rng.choice(['price', 'price', 'label'])} {rng.choice(have)}")
if not depth:
    rows[-1:] = ["special a"]
    depth["a"] = 0
rows.append(f"price {sorted(depth)[0]}")
print(len(rows))
print("\n".join(rows))

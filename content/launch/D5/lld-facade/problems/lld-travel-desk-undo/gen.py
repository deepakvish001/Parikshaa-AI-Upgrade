import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 20 if kind == "large" else 9
rows = [f"stock {rng.randint(8, 30)} {rng.randint(4, 12)} {rng.randint(2, 6)}"]
made = 0
while len(rows) < q - 1:
    x = rng.random()
    d = rng.choice("ab")
    if x < 0.12:
        if kind == "cabs":
            rows.append(f"stock {rng.randint(5, 30)} {rng.randint(3, 15)} {rng.randint(0, 2)}")
        elif kind == "rooms":
            rows.append(f"stock {rng.randint(5, 30)} {rng.randint(0, 4)} {rng.randint(0, 6)}")
        else:
            rows.append(f"stock {rng.randint(0, 25)} {rng.randint(0, 12)} {rng.randint(0, 6)}")
    elif x < 0.6:
        rows.append(f"trip {d} {rng.randint(1, top)}")
        made += 1
    elif x < 0.92:
        hi = max(1, made // 4 + 1)
        rows.append(f"cancel {d} {rng.randint(max(1, hi - 8), hi)}")
    else:
        rows.append("free")
rows.append("free")
print(len(rows))
print("\n".join(rows))

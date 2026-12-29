import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
letters = "abcd" if kind != "large" else "abcdefghijklmnopqrstuvwxyz"
fonts = ["serif", "mono", "bold"]
if kind == "onefont":
    fonts = ["serif"]
rows = []
size = 0
ask = 0.03 if kind == "large" else 0.12
while len(rows) < q - 1:
    x = rng.random()
    if x < ask:
        rows.append("draw")
    elif x < ask + 0.06:
        rows.append("cast")
    elif x < ask + 0.22 and size:
        rows.append(f"same {rng.randint(1, size)} {rng.randint(1, size)}")
    elif x < ask + 0.26:
        rows.append("page")
        size = 0
    elif x < ask + (0.36 if kind == "shelves" else 0.28):
        rows.append("shelf")
        size = 0
    else:
        rows.append(f"type {rng.choice(letters)} {rng.choice(fonts)}")
        size += 1
rows.append("cast")
print(q)
print("\n".join(rows))

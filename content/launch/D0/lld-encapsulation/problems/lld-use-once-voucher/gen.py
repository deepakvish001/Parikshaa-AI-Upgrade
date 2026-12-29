import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["red", "blue", "gold", "mint"][: 2 if kind == "two" else 4]
codes = ["rain42", "gain42", "main42", "moon7", "pot42x", "longsecret42"]
if kind == "two":
    codes = ["rain42", "gain42", "moon7"]
code_of = {}
rows = []
def make(n):
    code_of[n] = rng.choice(codes)
    rows.append(f"make {n} {code_of[n]} {rng.randint(1, 100000 if kind == 'large' else 500)}")
for n in names:
    make(n)
while len(rows) < q - 1:
    x, n = rng.random(), rng.choice(names)
    if x < 0.12:
        make(n)
    elif x < 0.55:
        rows.append(f"redeem {n} {code_of[n] if rng.random() < 0.2 else rng.choice(codes)}")
    elif x < 0.75:
        rows.append(f"state {n}")
    elif x < 0.82:
        rows.append(f"label {n}")
    else:
        rows.append(f"same {n} {rng.choice(names)}")
rows.append(f"state {names[0]}")
print(q)
print("\n".join(rows))

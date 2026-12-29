import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["tea", "bus", "ek", "do", "ab", "x", "mela", "2026", "namaste"]
rows = []
if kind != "long":
    rows.append(f"open {rng.randint(1, 5)}")
guess = 0
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.03 and kind != "long":
        rows.append(f"open {rng.randint(1, 5)}")
        guess = 0
    elif x < 0.28:
        far = rng.random() < 0.3
        w = rng.choice(words)
        rows.append(f"insert {guess + rng.randint(1, 40) if far else rng.randint(0, guess)} {w}")
        guess += len(w)
    elif x < 0.4:
        c = rng.randint(1, 6)
        rows.append(f"erase {rng.randint(0, guess + 2)} {c}")
        guess = max(0, guess - c)
    elif x < (0.6 if kind == "paint" else 0.45):
        rows.append(f"paint {rng.choice(['red', 'blue', 'green', 'white'])}")
    elif x < 0.72:
        rows.append("undo")
    elif x < 0.85:
        rows.append("redo")
    else:
        rows.append("show")
rows.append("show")
print(q)
print("\n".join(rows))

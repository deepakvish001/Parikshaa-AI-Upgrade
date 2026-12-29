import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "irfan", "tara"]
rows = []
made = 0
while len(rows) < q - 1:
    if made == 0 or rng.random() < 0.4:
        word = "made" if rng.random() < (0.8 if kind == "made" else 0.5) else "row"
        k = rng.randint(1, 8 if kind == "large" else 4)
        marks = []
        for _ in range(k):
            x = rng.random()
            marks.append(rng.randint(30, 35) if x < 0.4 else rng.randint(0, 40) if x < 0.5 else rng.randint(33, 100))
        rows.append(f"{word} {rng.choice(names)} " + " ".join(map(str, marks)))
        made += 1
    else:
        rows.append(f"{rng.choice(['long', 'short', 'short', 'board'])} {rng.randint(max(1, made - 6), made)}")
if made == 0:
    rows.append("row asha 40")
    made = 1
rows.append(f"short {rng.randint(1, made)}")
print(len(rows))
print("\n".join(rows))

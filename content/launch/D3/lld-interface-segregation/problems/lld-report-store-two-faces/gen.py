import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena"]
titles = [f"t{i}" for i in range(40 if kind == "many" else 4)]
rows = []
while len(rows) < q - 1:
    x, who, title = rng.random(), rng.choice(people), rng.choice(titles)
    if x < 0.4:
        rows.append(f"write {who} {title} w{rng.randint(1, 99)}")
    elif x < 0.55:
        rows.append(f"erase {who} {title}")
    elif x < 0.63:
        rows.append(f"spoil {title}")
    elif x < 0.75:
        rows.append(f"lines {title}")
    elif x < (0.8 if kind == "many" else 0.85):
        rows.append("titles")
    elif x < 0.92:
        rows.append(f"by {title}")
    elif x < 0.95 and kind != "leak":
        rows.append(f"faces {who}")
    else:
        rows.append(f"use {rng.choice(['main', 'north', 'south'])}")
rows.append("titles")
print(q)
print("\n".join(rows))

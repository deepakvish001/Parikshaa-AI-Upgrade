import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
shelves = ["hall", "attic"] if kind != "one" else ["hall"]
people = ["asha", "ravi", "meena", "john"]
titles = ["gita", "atlas", "novel", "poems", "maps", "comics"]
count = {s: 0 for s in shelves}
on = []
rows = []
while len(rows) < q - 2:
    x = rng.random()
    s = rng.choice(shelves)
    if x < (0.2 if kind != "large" else 0.04):
        if count[s] < 30:
            count[s] += 1
            rows.append(f"add {s} {rng.choice(titles)}")
    elif x < 0.3 or not on:
        p = rng.choice(people)
        if p not in on:
            on.append(p)
        rows.append(f"walk {p} {s}")
    elif x < 0.62:
        rows.append(f"next {rng.choice(on)}")
    elif x < 0.76:
        rows.append(f"more {rng.choice(on)}")
    elif x < 0.82:
        rows.append(f"restart {rng.choice(on)}")
    elif x < 0.95:
        p, o = rng.choice(on), rng.choice(people)
        if o not in on:
            on.append(o)
        rows.append(f"fork {p} {o}")
    elif x < 0.97 or kind != "large":
        rows.append(f"pairs {s}")
rows.append("walk asha hall")
rows.append("next asha")
print(q)
print("\n".join(rows))

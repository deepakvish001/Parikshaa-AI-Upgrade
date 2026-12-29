import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
places = ["north", "south", "east"][: 1 if kind == "single" else 2 if kind == "move" else 3]
names = ["asha", "ravi", "meena", "kabir", "zoya", "john"]
if kind == "large":
    names = [f"st-{i}" for i in range(80)]
fees = {s: (0 if kind == "move" and rng.random() < 0.6 else rng.randint(1, 1000 if kind == "large" else 30)) for s in places}
rows = [f"school {s} {fees[s]}" for s in places]
due = {s: {} for s in places}
while len(rows) < q - 2:
    x = rng.random()
    s = rng.choice(places)
    who = rng.choice(names)
    if x < 0.27:
        rows.append(f"admit {s} {who}")
        due[s].setdefault(who, fees[s])
    elif x < 0.6:
        if due[s] and rng.random() < 0.85:
            who = rng.choice(sorted(due[s]))
        d = due[s].get(who, 0)
        y = rng.random()
        amount = d if y < 0.6 else rng.randint(1, d) if d and y < 0.85 else d + 1
        amount = min(1000, max(1, amount))
        rows.append(f"visitor {s} {who} {amount}" if rng.random() < 0.25 else f"pay {s} {rng.randint(1, 3)} {who} {amount}")
        if amount <= d:
            due[s][who] = d - amount
    elif x < 0.8:
        free = [n for n in sorted(due[s]) if due[s][n] == 0]
        if free and rng.random() < 0.85:
            who = rng.choice(free)
        t = rng.choice(places)
        rows.append(f"move {s} {who} {t}")
        if due[s].get(who) == 0 and who not in due[t]:
            del due[s][who]
            due[t][who] = fees[t]
    elif x < 0.87:
        rows.append(f"taken {s} {rng.randint(1, 3)}")
    elif x < 0.95:
        rows.append(f"owing {s}")
    else:
        rows.append(f"total {s}")
rows += [f"owing {places[0]}", f"total {places[-1]}"]
print(q)
print("\n".join(rows))

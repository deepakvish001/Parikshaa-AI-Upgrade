import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rooms = ["hall", "cave", "roof", "lake", "yard"]
things = ["rope", "shield", "apple", "lamp"]
rows, games, now = [], 0, 0
def start():
    global games, now
    games += 1
    now = games
    rows.append(f"game {rng.choice(rooms[:3])} {rng.randint(1, 3 if kind != 'big' else 20)} {rng.randint(1, 4 if kind != 'big' else 50)}")
    for name in rooms[:4]:
        if rng.random() < 0.8:
            rows.append(f"room {name}")
    for _ in range(3 if kind != "alone" else 0):
        rows.append(f"link {rng.choice(rooms[:4])} {rng.choice(rooms[:4])}")
start()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.025 and games < 30:
        start()
    elif x < 0.06:
        rows.append(f"turn {rng.randint(max(1, games - 2), games)}")
    elif x < 0.09:
        rows.append(f"room {rng.choice(rooms)}")
    elif x < 0.14 and kind != "alone":
        rows.append(f"link {rng.choice(rooms)} {rng.choice(rooms)}")
    elif x < 0.26:
        rows.append(f"foe {rng.choice(rooms[:4])} {rng.randint(1, 30 if rng.random() < 0.15 else 5)}")
    elif x < 0.38:
        rows.append(f"walk {rng.choice(rooms[:4])}")
    elif x < 0.52:
        rows.append(f"pick {rng.choice(things)} {rng.randint(1, 5 if kind != 'big' else 300)}")
    elif x < 0.6:
        rows.append(f"drop {rng.choice(things)}")
    elif x < 0.68:
        rows.append("fight")
    elif x < 0.73:
        rows.append("spoil")
    elif x < 0.79:
        rows.append(f"demo {rng.choice(rooms)} {rng.choice([0, 5, 20])} {rng.randint(0, 2)} {rng.randint(0, 3)} {rng.choice(rooms)} {rng.choice(things)} {rng.randint(1, 9)}")
    else:
        rows.append("show")
rows = rows[:q - 1] + ["show"]
print(len(rows))
print("\n".join(rows))

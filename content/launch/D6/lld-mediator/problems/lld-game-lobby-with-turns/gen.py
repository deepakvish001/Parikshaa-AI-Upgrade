import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ravi", "meera", "kabir", "zoya", "dev", "tara", "imran"]
rows, info = [], {}
lobbies, count = [], 0
def add_lobby():
    global count
    i = len(lobbies)
    seats = rng.randint(2, 6) if kind == "large" else rng.choice([2, 3, 3, 4])
    lobbies.append(f"t{i}")
    rows.append(f"lobby t{i} {seats} {rng.choice([10, 20, 30, 30]) if kind != 'large' else rng.randint(20, 100)}")
    for _ in range(seats + rng.randint(0, 1)):
        name = pool[count % 8] + (str(count // 8) if count >= 8 else "")
        count += 1
        if rng.random() < (0.55 if kind == "robots" else 0.3):
            rows.append(f"robot {name} t{i} {rng.choice([5, 7, 10, 15])}")
            info[name] = ("robot", f"t{i}")
        else:
            rows.append(f"guest {name} t{i}")
            info[name] = ("guest", f"t{i}")
        rows.append(f"sit {name}")
add_lobby()
if kind != "robots" and q >= 60:
    add_lobby()
while len(rows) < q - 1:
    if kind == "large" and len(lobbies) < 12 and rng.random() < 0.02:
        add_lobby()
    at = rng.choice(lobbies)
    here = [n for n in info if info[n][1] == at]
    people = [n for n in here if info[n][0] == "guest"]
    x = rng.random()
    if x < 0.2:
        rng.shuffle(here)
        for n in here:
            rows.append(f"ready {n}")
    elif x < 0.6 and people:
        for n in people:
            rows.append(f"play {n} {rng.choice([1, 5, 10, 15])}")
    elif x < 0.7:
        rows.append(f"leave {rng.choice(here)}")
    elif x < 0.82:
        rows.append(f"sit {rng.choice(here)}")
    elif x < 0.9 and people:
        rows.append(f"news {rng.choice(people)}")
    else:
        rows.append(f"table {at}")
rows = rows[:q - 1] + ["table t0"]
print(q)
print("\n".join(rows))

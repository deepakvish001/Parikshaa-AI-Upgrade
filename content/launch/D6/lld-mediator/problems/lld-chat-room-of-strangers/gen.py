import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ravi", "meera", "kabir", "zoya", "dev", "tara", "imran"]
most = 40 if kind == "large" else rng.randint(4, 8)
rows, users, all_names = [], [], []
def add():
    i = len(all_names)
    name = pool[i % 8] + (str(i // 8) if i >= 8 else "")
    bot = rng.random() < (0.5 if kind == "bots" else 0.25) and len(users) > 0
    room = rng.choice(["a", "a", "a", "b"] if kind == "bots" else ["a", "a", "a", "b", "b", "tap"])
    rows.append(f"{'bot' if bot else 'user'} {name} {room}")
    all_names.append(name)
    if not bot:
        users.append(name)
for _ in range(3):
    add()
while len(rows) < q - 1:
    x = rng.random()
    if len(all_names) < most and x < 0.2:
        add()
    elif x < 0.55:
        text = rng.choice(["hi", "ping", "bye", "bye", "chai"] if kind == "bots" else ["hi", "ping", "bye", "chai", "exam", "match"])
        rows.append(f"say {rng.choice(users)} {text}")
    elif x < 0.67:
        rows.append(f"tell {rng.choice(users)} {rng.choice(all_names + ['nobody'])} {rng.choice(['ok', 'ping', 'bye', 'psst'])}")
    elif x < 0.84:
        rows.append(f"join {rng.choice(all_names)}")
    elif x < 0.91:
        rows.append(f"leave {rng.choice(all_names)}")
    elif kind != "large" or x < 0.92:
        rows.append(f"inbox {rng.choice(users)}")
rows.append(f"inbox {rng.choice(users)}")
print(q)
print("\n".join(rows))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
owns = ["pay", "pay-card", "bus", "all", "bus-pass"]
areas = ["pay", "pay-card", "payroll", "pay-card-new", "bus", "bus-pass", "busy", "mess"]
words = ["late", "slow", "retry", "ok", "no seat", "code 7", "lost"]
pages = ["file", "mail", "wall"]
many = {"long": 40, "large": 25}.get(kind, rng.randint(3, 6))
rows, names, loggers = [], [], []


def chain():
    k = rng.randint(2, min(6, len(names)))
    picked = sorted(rng.sample(range(len(names)), k))
    rows.append("chain " + " ".join(names[i] for i in picked))


for i in range(many):
    name = f"h{i + 1}"
    names.append(name)
    if rng.random() < (0.5 if kind == "count" else 0.25):
        rows.append(f"every {name} {rng.randint(2, 4)} {rng.choice(pages)}")
    else:
        loggers.append(name)
        end = "stop" if rng.random() < (0.5 if kind == "stop" else 0.2) else "go"
        rows.append(f"area {name} {rng.choice(owns)} {rng.randint(1, 3)} {rng.choice(pages)} {end}")
for i in range(0, many - 1, 5):
    rows.append("chain " + " ".join(names[i:i + 6]))
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        chain()
    elif x < 0.16 and loggers:
        rows.append(f"level {rng.choice(loggers)} {rng.randint(1, 4)}")
    elif x < 0.85:
        at = names[0] if rng.random() < 0.7 else rng.choice(names)
        rows.append(f"log {at} {rng.randint(1, 4)} {rng.choice(areas)} {rng.choice(words)}")
    else:
        rows.append(f"page {rng.choice(pages)}")
rows = rows[:q - 1]
rows.append("page file")
print(q)
print("\n".join(rows))

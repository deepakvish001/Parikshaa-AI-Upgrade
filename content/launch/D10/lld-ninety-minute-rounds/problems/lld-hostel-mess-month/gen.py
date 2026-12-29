import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "john"]
food = ["dosa", "poha", "idli", "rajma"]
days = 60 if kind == "long" else rng.randint(8, 16)
rows = [f"mess {days} {rng.randint(2, 4)}"]
today = 1
def start():
    order = food[:]
    rng.shuffle(order)
    for f in order[:3]:
        rows.append(f"dish {f} {rng.randint(20, 160)}")
    for p in people[:3]:
        rows.append(f"join {p} {rng.choice(['full 0', f'less {rng.randint(1, 60)}', f'cap {rng.randint(20, 90)}'])}")
start()
while len(rows) < q - 2:
    x = rng.random()
    p = rng.choice(people[:3] if rng.random() < 0.95 else people)
    f = rng.choice(food)
    near = max(0, today + rng.randint(-1 if x < 0.1 else 0, 3))
    if kind == "votes" and x < 0.45:
        d = today + rng.randint(0, 1)
        y = rng.random()
        rows.append(f"vote {p} {d} {f}" if y < 0.6 else f"leave {p} {d} {d + rng.randint(1, 4)}" if y < 0.72 else f"close {d}")
    elif x < 0.16:
        rows.append(f"menu {near} {f}")
    elif x < 0.26:
        rows.append(f"vote {p} {near} {f}")
    elif x < 0.32:
        rows.append(f"close {near}")
    elif x < 0.42:
        rows.append(f"leave {p} {near} {near + rng.randint(0, 6)}")
    elif x < 0.52:
        rows.append(f"back {p}")
    elif x < 0.57:
        rows.append(f"price {f} {rng.randint(20, 160)}")
    elif x < 0.59:
        rows.append(f"dish {f} {rng.randint(20, 160)}")
    elif x < 0.61:
        rows.append(f"join {p} cap {rng.randint(20, 90)}")
    elif x < 0.80:
        rows.append("night")
        today = min(today + 1, days + 1)
    elif x < 0.9:
        rows.append(f"sheet {p}")
    else:
        rows.append(f"bill {p}")
    if today > days and rng.random() < 0.2 and len(rows) < q - 12:
        days, today = rng.randint(8, 16), 1
        rows.append(f"mess {days} {rng.randint(2, 4)}")
        start()
rows.append("sheet asha")
rows.append("bill ravi")
print(len(rows))
print("\n".join(rows))

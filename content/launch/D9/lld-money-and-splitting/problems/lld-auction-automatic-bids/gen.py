import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
people = ["anil", "bina", "chand", "divya", "eknath"]
letters = "abcdefghijklmnopqrstuvwxyz"
time = 0
items = []
price = {}
rows = []
def opening():
    item = "lot" + letters[len(items) // 26] + letters[len(items) % 26]
    items.append(item)
    start = rng.randint(1, 500 if big else 60)
    price[item] = start
    minutes = rng.randint(1, 40) if kind != "late" else rng.randint(1, 8)
    step = rng.choice([f"flat {rng.randint(1, 9)}", f"percent {rng.randint(1, 40)}"])
    if big:
        step = rng.choice(["flat 1", "percent 1", "flat 3"])
        minutes = rng.randint(50, 400)
    rows.append(f"open {item} {start} {rng.randint(1, 10000 if big else 260)} {minutes} {step}")
for _ in range(2):
    opening()
while len(rows) < q - 2:
    x = rng.random()
    item = rng.choice(items[-3:]) if rng.random() < 0.96 else rng.choice(items + ["ghost"])
    base = price.get(item, 1)
    who = rng.choice(people)
    if x < 0.07:
        if rng.random() < 0.9:
            opening()
        else:
            rows.append(f"open {item} 5 5 5 flat 1")
    elif x < 0.18:
        time += rng.randint(1, 4 if kind == "late" else 7)
        rows.append(f"time {time}")
        if rng.random() < 0.5:
            rows.append("close")
    elif x < 0.42:
        amount = min(10000, base + rng.randint(0, 400 if big else 25))
        price[item] = max(base, amount)
        rows.append(f"bid {item} {who} {amount}")
        if rng.random() < 0.5:
            rows.append(rng.choice(["price ", "leader ", "ends "]) + item)
    elif x < 0.72:
        limit = min(10000, base + rng.randint(0, 9000 if big else 90))
        if not big:
            price[item] = base + rng.randint(0, 15)
        rows.append(f"auto {item} {who} {limit}")
        rows.append(rng.choice(["price ", "leader ", "next ", "ends "]) + item)
    elif x < 0.77:
        rows.append(f"stop {item} {who}")
    else:
        rows.append(rng.choice(["price ", "leader ", "next ", "ends "]) + item)
rows = rows[:q - 2] + [f"time {time + 500}", "close"]
print(q, rng.randint(2, 6) if kind == "late" else rng.choice([0, 3, 5, 10]))
print("\n".join(rows))

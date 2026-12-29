import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
members = ["asha", "ben", "chitra", "dev"]
rows, titles, day = [], [], 1
def start():
    global day
    day = rng.randint(1, 5)
    titles.clear()
    rows.append(f"library {rng.randint(1, 3)}")
    for i in range(rng.randint(3, 5)):
        k = rng.choice({"mix": ["paper", "ebook", "game"], "ebook": ["ebook", "ebook", "paper"], "late": ["paper", "game", "game"]}[kind])
        t = f"{k[0]}{i + 1}"
        titles.append(t)
        if k == "paper":
            rows.append(f"paper {t} {rng.randint(1, 2)}")
        elif k == "ebook":
            rows.append(f"ebook {t} {rng.randint(1, 2)} {rng.choice([2, 4, 8, 30, 100])}")
        else:
            rows.append(f"game {t}")
start()
left = 60
while len(rows) < q - 1:
    left -= 1
    if left < 0 and q - len(rows) > 40 and rng.random() < 0.03:
        start()
        left = 60
    if rng.random() < 0.4 and day < 9900:
        day += rng.choice([1, 1, 2, 3, 7, 8] if kind != "late" else [1, 1, 2, 4])
    m = rng.choice(members)
    x = rng.random()
    if x < 0.5:
        rows.append(f"lend {m} {rng.choice(titles) if rng.random() < 0.97 else 'x9'} {day}")
    elif x < 0.8:
        rows.append(f"back {m} {rng.choice(titles)} {day}")
    elif x < 0.98:
        rows.append(f"loans {m} {day}")
    else:
        rows.append(f"paper {rng.choice(titles)} 5")
rows = rows[:q - 1]
rows.append(f"loans asha {day}")
print(q)
print("\n".join(rows))

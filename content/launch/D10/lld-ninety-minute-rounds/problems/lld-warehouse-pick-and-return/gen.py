import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
goods = ["rice", "oil", "soap", "tea"]
shelves = ["a", "b", "c", "d", "e"]
big = kind == "large"
rows = []
names = []
done = []
def start():
    rows.append(f"house {rng.choice(['nearest', 'fullest', 'emptiest'])}")
    for s in rng.sample(shelves, 4):
        rows.append(f"rack {s} {rng.randint(100, 1000) if big else rng.randint(4, 14)} {rng.randint(1, 5)}")
    names.clear()
    done.clear()
start()
turn = 0
while len(rows) < q - 6:
    x = rng.random()
    item = rng.choice(goods[:3] if rng.random() < 0.95 else goods)
    n = rng.randint(1, 300) if big else rng.randint(1, 8)
    if x < 0.22:
        rows.append(f"put {item} {n * 2 if kind == 'tight' else n}")
    elif x < 0.44:
        if not names or rng.random() < 0.3:
            turn += 1
            names.append(f"o{turn}")
        rows.append(f"reserve {rng.choice(names + done[-1:])} {item} {max(1, n * 2 // 3)}")
    elif x < 0.56 and names:
        o = names.pop(rng.randrange(len(names)))
        done.append(o)
        rows.append(f"pick {o}")
    elif x < 0.60 and names:
        rows.append(f"cancel {rng.choice(names + done[-1:])}")
    elif x < 0.80 and done:
        rows.append(f"back {rng.choice(done[-2:])} {item} {max(1, n // 2)} {rng.choice(['good', 'bad'])}")
    elif x < 0.88:
        rows.append(f"available {item}")
    elif x < 0.91:
        rows.append(f"damaged {item}")
    elif x < 0.98:
        rows.append(f"show {rng.choice(shelves)}")
    elif x < 0.99:
        rows.append(f"rack {rng.choice(shelves)} {n} {rng.randint(1, 5)}")
    elif len(rows) > 40 and len(rows) < q - 20:
        start()
for s in shelves[:4]:
    rows.append(f"show {s}")
rows.append("available rice")
rows.append("damaged rice")
print(len(rows))
print("\n".join(rows))

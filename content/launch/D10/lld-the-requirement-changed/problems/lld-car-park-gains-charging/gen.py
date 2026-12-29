import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
cars = ["ka-%d" % i for i in range(1, 7 if not big else 61)]
rows = []
now = 0
made = []
def park():
    s = rng.randint(3, 6) if not big else 50
    k = rng.randint(1, 3) if not big else 15
    body = " ".join(map(str, rng.sample(range(1, s + 1), k)))
    rows.append(f"park {s} {rng.randint(1, 30)} {rng.randint(1, 12)} {k} {body}")
def make():
    name = "p%d" % (len(made) + 1)
    x = rng.random()
    if x < (0.2 if kind == "own" else 0.35):
        a = now + rng.randint(0, 200)
        rows.append(f"period {name} {a} {a + rng.randint(20, 600)}")
    elif x < (0.5 if kind == "own" else 0.75):
        rows.append(f"minutes {name} {rng.randint(30, 500)}")
    else:
        rows.append(f"stays {name} {rng.randint(1, 3)}")
    made.append(name)
park()
make()
make()
for c in cars[:3]:
    rows.append(f"give {c} {rng.choice(made)}")
while len(rows) < q - 2:
    x = rng.random()
    c = rng.choice(cars)
    if x > 0.3:
        now = min(100000, now + rng.choice([0, 1, 5, 20, 60, 61, 130]) // (4 if q > 400 else 1))
    if x < 0.01:
        park()
    elif x < 0.07:
        make()
        rows.append(f"give {c} {made[-1]}")
    elif x < 0.14:
        rows.append(f"give {c} {rng.choice(made[-4:])}")
    elif x < 0.24:
        rows.append(f"charge {c} {rng.randint(1, 20)}")
    elif x < 0.28:
        rows.append("free")
    elif x < 0.58:
        rows.append(f"enter {c} {rng.choice(['plain', 'plain', 'electric'])} {now}")
    elif x < 0.78:
        rows.append(f"fee {c} {now}")
    else:
        rows.append(f"leave {c} {now}")
rows.append(f"leave {cars[0]} {now}")
rows.append("free")
print(len(rows))
print("\n".join(rows))

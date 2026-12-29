import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["ganga", "yamuna", "kaveri", "tapti"]
rows = []
made = {}


def make(name):
    per = rng.choice([1, 2, 3, 7, 8, 10, 12]) if kind != "large" else rng.randint(1, 100)
    rate = rng.randint(20, 120) if kind != "large" else rng.randint(1, 1000)
    least = rng.randint(1, 8)
    made[name] = (per, least)
    rows.append(f"hostel {name} {per} {rate} {rng.randint(0, rate)} {least} {rng.randint(1, 9)} {rng.randint(1, 120)}")


for name in names[: 1 if kind == "one" else 4]:
    make(name)
while len(rows) < q:
    name = rng.choice(list(made))
    per, least = made[name]
    x = rng.random()
    if x < 0.06:
        make(name)
    elif x < 0.3:
        rows.append(f"room {name} {rng.randint(1, 5000 if kind == 'large' else 5 * per)}")
    elif x < 0.6:
        a = rng.randint(1, 5 * per)
        rows.append(f"floor {name} {a} {min(5000, max(1, a + rng.randint(-per, per)))}")
    elif x < 0.85:
        days = rng.randint(0, 31)
        rows.append(f"mess {name} {days} {min(days, max(0, least + rng.randint(-2, 3)))}")
    else:
        rows.append(f"fine {name} {rng.randint(0, 1000 if kind == 'large' else 30)}")
if not rows[-1].startswith("fine"):
    rows[-1] = f"fine {names[0]} {rng.randint(0, 40)}"
print(len(rows))
print("\n".join(rows))

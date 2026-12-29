import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ben", "chitra", "dev", "esha", "farid"]
rows, people, ids = [], [], []
days = 365 if kind == "large" else 9
def some():
    names = rng.sample(people, rng.randint(1, len(people)))
    return f"{len(names)} " + " ".join(names)
def amount():
    return rng.randint(1, 10000 if kind == "large" else 30)
while len(rows) < q - 1:
    x = rng.random()
    if not rows or x < (0.002 if kind == "large" else 0.02):
        people = rng.sample(pool, rng.randint(2, 6 if kind == "large" else 4))
        ids = []
        rows.append(f"book {rng.choice(['plain', 'fee'])} {len(people)} " + " ".join(people))
    elif x < (0.3 if kind == "rates" else 0.17):
        rows.append(f"rate {rng.choice(['usd', 'eur'])} {rng.randint(1, days)} {rng.randint(1, 200 if kind == 'large' else 20)}")
    elif x < 0.42 or not ids:
        if ids and rng.random() < 0.15:
            name = rng.choice(ids)
        else:
            name = f"e{len(ids) + 1}"
            ids.append(name)
        rows.append(f"add {name} {rng.randint(1, days)} {rng.choice(people)} {amount()} {rng.choice(['inr', 'usd', 'usd', 'eur'])} {some()}")
    elif x < 0.6:
        rows.append(f"edit {rng.choice(ids[-6:] + ['e0'])} {rng.randint(1, days)} {amount()} {some()}")
    elif x < 0.67:
        rows.append(f"remove {rng.choice(ids[-6:] + ['e0'])}")
    elif x < 0.75:
        rows.append(f"history {rng.choice(ids[-6:] + ['e0'])}")
    else:
        rows.append(f"balances {rng.randint(1, days)}")
rows.append(f"balances {days}")
print(q)
print("\n".join(rows))

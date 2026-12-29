import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
tables = "a" if kind == "again" else "abc"
while len(rows) < q - 1:
    t, x = rng.choice(tables), rng.random()
    if x < 0.12:
        rows.append(f"new {t} {rng.choice(['paneer', 'bhindi', 'chole', 'baingan'])}")
    elif x < 0.22:
        rows.append(f"rotis {t} {rng.choice([0, 0, 2, 4, rng.randint(0, 20)])}")
    elif x < 0.34:
        rows.append(f"rice {t} {rng.choice(['none', 'plain', 'jeera', 'lemon'])}")
    elif x < 0.46:
        rows.append(f"spice {t} {rng.randint(1, 5)}")
    elif x < 0.52:
        rows.append(f"curd {t} {rng.choice(['yes', 'no'])}")
    elif x < 0.6:
        rows.append(f"extra {t} {rng.choice(['papad', 'salad', 'pickle', 'kheer'])}")
    elif x < 0.63:
        rows.append(f"light {t}")
    else:
        rows.append(f"serve {t}")
rows.append("serve a")
print(q)
print("\n".join(rows))

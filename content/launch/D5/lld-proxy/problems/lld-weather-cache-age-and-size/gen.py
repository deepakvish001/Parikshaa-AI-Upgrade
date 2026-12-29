import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cities = ["pune", "goa", "agra", "leh", "puri", "ooty", "delhi"]
if kind == "large":
    cities += [f"c{i}" for i in range(1, 60)]
names = ["home", "farm"]
def cache(b):
    if kind == "large":
        return f"cache {b} {rng.randint(20, 300)} {rng.randint(20, 50)}"
    return f"cache {b} {rng.choice([0, 3, 6, 10] if kind != 'fresh' else [40, 60])} {rng.randint(1, 4)}"
rows = [cache(b) for b in names]
works = True
while len(rows) < q - 1:
    x = rng.random()
    b, c = rng.choice(names), rng.choice(cities)
    if x < 0.01:
        rows.append(cache(b))
    elif x < 0.13:
        rows.append(f"tick {rng.randint(1, 5)}")
    elif x < 0.22:
        rows.append(f"temp {c} {rng.randint(0, 50)}")
    elif x < 0.25 or (not works and x < 0.35):
        works = not works
        rows.append("up" if works else "down")
    elif x < 0.28:
        rows.append(f"forget {b} {c}")
    elif x < (0.3 if kind == "large" else 0.4):
        rows.append(f"cities {b}")
    elif x < 0.44:
        rows.append("log")
    else:
        rows.append(f"ask {b} {c}")
rows.append("log")
print(q)
print("\n".join(rows))

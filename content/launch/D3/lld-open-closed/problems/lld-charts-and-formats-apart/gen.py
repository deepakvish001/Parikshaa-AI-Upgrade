import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
charts = ["north", "south", "east", "west"]
formats = ["paper", "screen", "mail", "north", "board"]
titles = ["sales", "visits", "runs"]
labels = ["a", "b", "c", "mon", "tue"]
top = {"large": 1000000, "zero": 1}.get(kind, 9)
rows = []
have = {}
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.12:
        name = rng.choice(charts)
        rows.append(f"{rng.choice(['bar', 'share', 'running'] if kind != 'own' else ['running', 'share'])} {name} {rng.choice(titles)}")
        have.setdefault(name, 0)
    elif x < 0.24:
        rows.append(f"{rng.choice(['line', 'csv', 'tag', 'peak'])} {rng.choice(formats)}")
    elif x < 0.6 and have:
        name = rng.choice(sorted(have))
        if have[name] < 50:
            have[name] += 1
            rows.append(f"row {name} {rng.choice(labels)} {rng.randint(0, top)}")
        else:
            rows.append(f"export {name} {rng.choice(formats)}")
    elif x < 0.85:
        rows.append(f"export {rng.choice(charts)} {rng.choice(formats)}")
    else:
        rows.append(f"all {rng.choice(charts)}")
rows.append(f"all {rng.choice(charts)}")
print(q)
print("\n".join(rows))

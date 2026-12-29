import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
titles = ["tara", "megh", "nadi", "dhoop", "raat"]
lists = ["road", "sleep", "gym", "rain"]
rows = []
for t in titles[:4]:
    rows.append(f"song {t} {rng.randint(1, 3600 if kind == 'large' else 300)}")
for p in lists[:2]:
    rows.append(f"list {p}")
while len(rows) < q - 1:
    x = rng.random()
    t, p = rng.choice(titles), rng.choice(lists)
    if x < 0.03:
        rows.append(f"song {t} {rng.randint(1, 300)}")
    elif x < (0.2 if kind == "drops" else 0.1):
        rows.append(f"list {p}")
    elif x < 0.38:
        rows.append(f"add {p} {t}")
    elif x < 0.52:
        rows.append(f"playall {p}")
    elif x < 0.6:
        rows.append(f"play {t}")
    elif x < 0.8:
        rows.append(f"plays {t}")
    elif x < (0.86 if kind == "drops" else 0.95):
        rows.append(f"length {p}")
    else:
        rows.append(f"drop {p}")
rows.append("plays tara")
print(q)
print("\n".join(rows))

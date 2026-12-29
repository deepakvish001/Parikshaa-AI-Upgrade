import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["save", "cut", "copy", "ok", "help"]
themes = {"mix": ["light", "dark", "paper"], "paper": ["paper", "paper", "light"], "same": ["dark", "light"]}[kind]
rows, used, cur = [], [], 0
while len(rows) < q - 1:
    x = rng.random()
    if not used or x < 0.05 or used[cur] >= 58:
        rows.append("open " + rng.choice(themes))
        used.append(0)
        cur = len(used) - 1
    elif x < 0.13:
        cur = rng.randrange(max(0, len(used) - 4), len(used))
        rows.append(f"use {cur + 1}")
    elif x < 0.32:
        rows.append("button " + rng.choice(names))
        used[cur] += 1
    elif x < 0.42:
        rows.append("menu")
        used[cur] += 1
    elif x < 0.6:
        rows.append("item " + rng.choice(names))
        used[cur] += 1
    elif x < 0.78:
        rows.append("press " + rng.choice(names))
    elif x < 0.95:
        rows.append("show")
    else:
        rows.append("made")
rows.append("show")
print(q)
print("\n".join(rows))

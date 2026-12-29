import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
shapes = ["sun", "tree", "hut", "kite"]
colors = ["red", "blue", "green", "pink"]
titles = ["a", "b", "c"]
rows = []
big = kind == "large"
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.1 if big else 0.2):
        rows.append(f"draw {rng.choice(shapes)} {rng.choice(colors)}")
    elif x < 0.4:
        rows.append(f"recolor {rng.randint(1, 60 if big else 4)} {rng.choice(colors)}")
    elif x < 0.55:
        rows.append(f"save {rng.choice(titles)}")
    elif x < 0.8:
        rows.append(f"restore {rng.choice(titles)}")
    elif x < 0.86:
        rows.append(f"pad {rng.randint(1, 2)}" if kind != "one" else "show")
    elif x < 0.89:
        rows.append("blank")
    elif not big or x < 0.93:
        rows.append("show")
rows.append("show")
print(q)
print("\n".join(rows))

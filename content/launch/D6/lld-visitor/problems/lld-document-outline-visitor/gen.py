import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
titles = ["intro", "rules", "food", "bus", "notes"]
pics = ["map", "logo", "hall"]
rows = [f"doc {rng.choice(titles)}"]
level = 1
top = {"deep": 12, "flat": 2}.get(kind, 5)
fresh = 0.02 if kind == "large" else 0.06
def ask():
    d = rng.choice([1, 2, 2, 3, 3, 4, 12])
    return rng.choice([f"outline {d}", f"outline {d}", "count", "count", f"trace {rng.choice(titles)}", f"trace {rng.choice(titles)}", f"shelf {d}", "shelfcount"])
while len(rows) < q - 1:
    x = rng.random()
    if x < fresh:
        rows.append(f"doc {rng.choice(titles)}")
        level = 1
    elif x < 0.34 and level < top:
        rows.append(f"open {rng.choice(titles)}")
        level += 1
    elif x < (0.42 if kind == "deep" else 0.52):
        rows.append("close")
        level = max(1, level - 1)
    elif x < 0.68:
        rows.append(f"para {rng.randint(1, 1000 if kind == 'large' else 20)}")
    elif x < 0.75:
        rows.append(f"picture {rng.choice(pics)}")
    else:
        rows.append(ask())
rows.append(ask())
print(q)
print("\n".join(rows))

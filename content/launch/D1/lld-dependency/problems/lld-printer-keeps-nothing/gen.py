import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
titles = ["bill", "notes", "form-a", "leave_1", "map"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    d = rng.choice("ab" if kind == "few" else "abc")
    p = rng.choice("12")
    if x < 0.22:
        rows.append(f"write {d} {rng.choice([5, 10, 15, 25, rng.randint(1, 1000 if kind == 'large' else 40)])}")
    elif x < 0.28:
        rows.append(f"clear {d}")
    elif x < 0.42:
        rows.append(f"rename {d} {rng.choice(titles)}")
    elif x < 0.66:
        rows.append(f"print {p} {d}")
    elif x < 0.83:
        rows.append(f"used {p}")
    else:
        rows.append(f"last {p}")
rows.append("used " + rng.choice("12"))
print(q)
print("\n".join(rows))

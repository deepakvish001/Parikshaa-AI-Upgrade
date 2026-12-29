import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
top = 366 if big else 14
names = ["single", "double", "suite", "family"]
rows = []
made = 0
for name in names[: 1 if kind == "tight" else 3]:
    rows.append(f"type {name} {rng.randint(1, 1 if kind == 'tight' else 100 if big and name == 'suite' else 3)} {rng.randint(50, 10000 if big else 900)}")


def stay():
    a = rng.randint(1, top - 1)
    return f"{a} {min(top, a + rng.randint(1, 120 if big else 5))}"


def number():
    return rng.randint(max(1, made // 2 - 4), made // 2 + 3) if made > 3 and rng.random() < 0.6 else rng.randint(1, min(1000, made + 1))


while len(rows) < q - 1:
    x = rng.random()
    kindof = rng.choice(names[:1] if kind == "tight" else names[:3] * 4 + names[3:])
    if x < 0.05:
        rows.append("plain")
    elif x < 0.14:
        f = rng.randint(1, top - 1)
        rows.append(f"season {f} {rng.randint(f, min(365, f + top // 2))} {rng.randint(1, 200)}")
    elif x < 0.16:
        rows.append(f"type {rng.choice(names[:3])} {rng.randint(1, 3)} {rng.randint(1, 500)}")
    elif x < 0.40:
        rows.append(f"book {kindof} {stay()}")
        made += 1 if kind == "large" or rng.random() < 0.5 else 0
    elif x < 0.66:
        rows.append(f"change {number()} {stay()}")
    elif x < 0.74:
        rows.append(f"cancel {number()}")
    elif x < 0.84:
        rows.append(f"free {kindof} {stay()}")
    else:
        rows.append(f"prices {number()}")
rows = rows[: q - 1] + ["prices 1"]
print(len(rows))
print("\n".join(rows))

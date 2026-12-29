import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["curtain", "music", "bell", "clap"]
lamps = ["red", "blue", "gold", "green"][:2 if kind == "deep" else 4]
own = [0] * 6
inner = [[0] * 6 for _ in range(6)]
top = 400 if q > 500 else 60


def sizes():
    total = [0] * 6
    for m in range(1, 6):
        total[m] = own[m] + sum(inner[m][n] * (1 + total[n]) for n in range(1, m))
    return total


rows = []
ran = []
while len(rows) < q - 2:
    x = rng.random()
    m = rng.choice([1, 2, 3] if kind == "deep" else [1, 1, 2, 2, 3, 4, 5])
    if x < (0.15 if len(rows) < 60 else 0.03):
        rows.append(f"set m{m} {rng.choice(lamps)} {rng.randint(0, 100)}")
        own[m] += 1
    elif x < (0.22 if len(rows) < 60 else 0.05):
        rows.append(f"say m{m} {rng.choice(words)}")
        own[m] += 1
    elif x < (0.36 if len(rows) < 60 else 0.07):
        if m == 1:
            continue
        n = rng.randint(1, m - 1)
        inner[m][n] += 1
        if max(sizes()) > top:
            inner[m][n] -= 1
            continue
        rows.append(f"put m{m} m{n}")
    elif x < 0.58:
        rows.append(f"run m{m}")
        ran.append(m)
    elif x < 0.8:
        k = ran.pop() if ran and rng.random() < 0.8 else m
        rows.append(f"undo m{k}")
    elif x < 0.94:
        rows.append("show")
    else:
        rows.append("diary")
rows += ["show", "diary"]
print(len(rows))
print("\n".join(rows))

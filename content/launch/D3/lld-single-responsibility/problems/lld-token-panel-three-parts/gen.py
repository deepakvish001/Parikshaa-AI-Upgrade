import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["east", "west", "main"]
counters = 20 if kind == "large" else 4
def make(who):
    line = "senior" if kind == "own" else rng.choice(["arrival", "senior"])
    size = 0 if kind == "own" and rng.random() < 0.6 else rng.choice([0, 1, 2, 3, 10 if kind == "large" else 4])
    return f"panel {who} {line} {size}"
rows = [make(who) for who in names]
while len(rows) < q - 1:
    x = rng.random()
    who = rng.choice(names)
    c = rng.randint(1, counters)
    if x < 0.01:
        rows.append(make(who))
    elif x < 0.4:
        rows.append(f"take {who} {rng.choice(['plain', 'plain', 'senior'])}")
    elif x < 0.75:
        rows.append(f"call {who} {c}")
    elif x < 0.9:
        rows.append(f"board {who}")
    else:
        rows.append(f"served {who} {c}")
rows.append("board main")
print(q)
print("\n".join(rows))

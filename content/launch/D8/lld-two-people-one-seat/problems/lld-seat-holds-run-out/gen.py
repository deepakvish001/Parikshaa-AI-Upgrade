import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["meera", "ravi", "tara"]
rows, races, t = [], 0, 0
minutes = rng.randint(2, 6)
seats = ["a1", "a2", "b1"][: rng.randint(1, 3)] if kind != "large" else ["a" + str(i) for i in range(1, 13)]
rows.append(f"desk {minutes} " + " ".join(seats))
start = {}
while len(rows) < q - 1:
    x = rng.random()
    s = rng.choice(seats) if rng.random() < 0.97 else "z9"
    p = rng.choice(people + (["last"] if races else []))
    if x < (0.2 if kind == "race" else 0.04) and races < 10:
        races += 1
        rows.append(f"race {s} {p} {rng.randint(2, 5)}")
        start[s] = t
    elif x < 0.42:
        rows.append(f"hold {s} {p}")
        start.setdefault(s, t)
    elif x < 0.6:
        jump = rng.randint(0, 2)
        if s in start and rng.random() < 0.5:
            jump = max(0, start.pop(s) + minutes - t - rng.randint(0, 1))
        t += jump
        rows.append(f"at {t}")
    elif x < 0.64:
        rows.append(f"pay {s} {p}")
    elif x < 0.72:
        rows.append(f"release {s} {p}")
    elif x < 0.88:
        rows.append(f"state {s}")
    elif x < 0.95:
        rows.append("count")
    elif x < 0.98:
        minutes = rng.randint(1, 6) if kind != "large" else rng.randint(1, 1000)
        rows.append(f"desk {minutes} " + " ".join(seats))
        start = {}
rows.append("count")
print(q)
print("\n".join(rows))

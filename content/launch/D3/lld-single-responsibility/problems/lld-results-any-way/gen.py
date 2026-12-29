import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "john"]
subjects = ["maths", "hindi", "art"]
rows = []
ways = {"day": 0, "night": 0}
while len(rows) < q - 1:
    x = rng.random()
    office = rng.choice(["day", "night"])
    if x < (0.1 if kind == "large" else 0.2):
        if ways[office] < 10:
            ways[office] += 1
            top = 2000 if kind == "large" else 4
            rows.append(f"way {office} {rng.choice(['sms', 'mail', 'board'])} {rng.randint(0, top)}")
    elif x < 0.5:
        value = rng.choice([34, 35, 36, 0, 100]) if kind == "edge" else rng.randint(20, 100)
        rows.append(f"mark {rng.choice(names)} {rng.choice(subjects)} {value}")
    elif x < 0.6:
        rows.append(f"average {rng.choice(names)}")
    else:
        rows.append(f"send {office} {rng.choice(names)}")
rows.append(f"send {rng.choice(['day', 'night'])} {rng.choice(names)}")
print(q)
print("\n".join(rows))

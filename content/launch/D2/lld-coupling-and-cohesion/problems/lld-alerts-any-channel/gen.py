import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["ravi", "desk", "night", "gate", "meena", "tank"][: 4 if kind == "few" else 6]
words = "water pump valve tank level low high stopped leaking gate 4 7 motor hot".split()
rows = []
while len(rows) < q:
    x = rng.random()
    name = rng.choice(names)
    if x < 0.12:
        rows.append(f"drop {name}")
    elif x < 0.5 or len(rows) < 2:
        k = rng.choice(["sms", "sms", "pager", "digest", "mail"] if kind != "own" else ["digest", "sms", "pager"])
        if k == "sms":
            rows.append(f"sms {name} {rng.randint(90000, 90020)} {rng.randint(1, 100 if kind == 'large' else 16)}")
        elif k == "mail":
            rows.append(f"mail {name} {rng.choice(['desk_box', 'head_box'])} {rng.choice(['ops', 'urgent', 'north'])}")
        elif k == "pager":
            rows.append(f"pager {name} {rng.randint(500, 509)} {rng.randint(1, 9)}")
        else:
            rows.append(f"digest {name} {rng.choice(['board', 'diary'])} {rng.randint(1, 4)}")
    else:
        text = " ".join(rng.choice(words) for _ in range(rng.randint(1, 8 if kind == "large" else 4)))
        rows.append(f"alert {rng.randint(1, 9)} {text}")
print(q)
print("\n".join(rows))

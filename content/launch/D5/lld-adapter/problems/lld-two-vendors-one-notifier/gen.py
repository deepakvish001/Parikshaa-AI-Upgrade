import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = [f"900000000{i}" for i in range(1, 5)]
texts = ["hi", "rain", "bus-late", "class-at-9", "class-at-10", "water-cut-today", "a", "exam_hall_changed"]
rows, added = [], 0
while len(rows) < q - 1:
    x = rng.random()
    if len(rows) > 8 and x < 0.03:
        rows.append("new")
        added = 0
    elif added < (2 if kind == "short" else 4) and x < 0.35:
        rows.append(f"add {rng.choice(['sms', 'chat', 'chat', 'letter'] if kind != 'chat' else ['chat', 'chat', 'sms'])}")
        added += 1
    elif x < 0.47:
        rows.append(f"know {rng.choice(['sms', 'chat'])} {rng.choice(people)}")
    elif x < 0.6:
        rows.append(f"trouble {rng.choice(['sms', 'chat'])} {rng.choice(['busy', 'broken'])} {rng.randint(1, 5 if kind == 'chat' else 2)}")
    elif x < 0.86:
        rows.append(f"alert {rng.choice(people)} {rng.choice(texts)}")
    else:
        rows.append("log")
rows.append("log")
print(q)
print("\n".join(rows))

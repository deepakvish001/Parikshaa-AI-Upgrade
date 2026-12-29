import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
top = 60 if big else 3
rows = [f"open {rng.randint(1, top)}"]
items = 0
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.1:
        rows.append(f"open {rng.randint(1, top)}")
        items = 0
    elif x < 0.4:
        if items < 20:
            items += 1
            rows.append(f"item {rng.choice(['tea', 'bun', 'pen', 'soap', 'rice'])} {rng.randint(1, 10000 if big else 40)} {rng.randint(1, 100 if big else 5)}")
    elif x < 0.6:
        rows.append(f"save {rng.choice(['paper', 'sms'])}")
    elif x < 0.85:
        rows.append(f"find {rng.choice(['paper', 'sms'])} {rng.randint(1, top)}")
    else:
        rows.append(rng.choice(["total", "paper", "sms"]))
rows.append(f"find sms {rng.randint(1, top)}")
print(q)
print("\n".join(rows))

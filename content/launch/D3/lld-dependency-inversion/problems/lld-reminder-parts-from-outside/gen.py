import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["ravi", "meena", "asif", "tara"]
texts = ["tea", "fees", "bus", "medicine", "call"]
rows = []
ids = 0
if kind == "slow":
    rows.append(f"slow {rng.randint(1, 6)}")
while len(rows) < q - 1:
    x = rng.random()
    big = kind == "large"
    if x < 0.36:
        ids += 1
        rows.append(f"remind {rng.choice(people)} {rng.randint(0, 1000 if big else 12)} {rng.choice(texts)}")
    elif x < 0.52:
        rows.append(f"wait {rng.randint(0, 60 if big else 6)}")
    elif x < 0.76:
        rows.append("tick")
    elif x < 0.84:
        rows.append(f"cancel {rng.randint(max(1, ids - 5), ids + 1)}")
    elif x < 0.89:
        rows.append(f"off {rng.choice(people)}")
    elif x < 0.94:
        rows.append(f"on {rng.choice(people)}")
    elif x < 0.96:
        rows.append(f"slow {rng.randint(0, 5)}")
    else:
        rows.append("restart")
rows.append("tick")
print(q)
print("\n".join(rows))

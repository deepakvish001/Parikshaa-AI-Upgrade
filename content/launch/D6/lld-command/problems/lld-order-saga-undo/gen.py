import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["pay", "pack", "ship", "label", "mail"]
rows = []
while len(rows) < q - 1:
    o = rng.choice(["o1", "o2", "o3"])
    rows.append(f"new {o}")
    k = rng.randint(1, 12 if kind == "long" else 5)
    fail = rng.randrange(k) if rng.random() < 0.6 else -1
    for i in range(k):
        a = rng.randint(1, 3) if i == fail else 0
        u = rng.choice([0, 0, 1, 2, 3] if kind == "stuck" else [0, 0, 0, 0, 1, 2])
        if rng.random() < 0.3:
            rows.append(f"patient {o} {rng.choice(names)} {a} {u} {rng.randint(1, 3)}")
        else:
            rows.append(f"step {o} {rng.choice(names)} {a} {u}")
    if rng.random() < 0.1:
        rows.append(f"{rng.choice(['cancel', 'retry', 'state', 'failed', 'stuck'])} {o}")
    rows.append(f"run {o}")
    for _ in range(rng.randint(2, 7)):
        x = rng.random()
        if x < 0.2:
            rows.append(f"cancel {o}")
        elif x < 0.45:
            rows.append(f"retry {o}")
        elif x < 0.65:
            rows.append(f"stuck {o}")
        elif x < 0.75:
            rows.append(f"failed {rng.choice([o, 'o1', 'o2'])}")
        elif x < 0.83:
            rows.append(f"state {rng.choice([o, 'o3', 'o2'])}")
        elif x < 0.88:
            rows.append(f"run {o}")
        elif x < 0.92:
            rows.append(f"step {o} gift 0 0")
        else:
            rows.append("diary")
    if rng.random() < 0.5:
        rows.append("diary")
rows = rows[:q - 1] + ["diary"]
print(q)
print("\n".join(rows))

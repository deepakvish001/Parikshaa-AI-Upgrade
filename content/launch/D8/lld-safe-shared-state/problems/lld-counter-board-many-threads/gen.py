import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pool = ["tea", "bus", "gate-1", "milk", "ghee_2", "mela"]
rows, names = [], []
while len(rows) < q:
    if not names or (rng.random() < 0.05 and len(rows) < q - 1):
        names = rng.sample(pool, rng.randint(2, 5))
        rows.append("board " + " ".join(names))
        continue
    n = rng.choice(names)
    x = rng.random()
    crowd = {"calm": 0.1, "mix": 0.4, "race": 0.7}[kind]
    if x < crowd:
        k = rng.choice(["race", "race", "cross", "pair"])
        if k == "race":
            rows.append(f"race {n} {rng.randint(2, 8)} {rng.choice([3, 6, 12, 100000])}")
        elif k == "cross":
            rows.append(f"cross {n} {rng.randint(1, 9)}")
        else:
            rows.append("pair " + " ".join(rng.sample(names, 2)))
    else:
        n = rng.choice(names + [rng.choice(pool)])
        k = rng.choice(["value", "take", "add", "add", "add"])
        rows.append(f"add {n} {rng.randint(1, 9)} {rng.choice([5, 10, 20, 100000])}" if k == "add" else f"{k} {n}")
print(q)
print("\n".join(rows))

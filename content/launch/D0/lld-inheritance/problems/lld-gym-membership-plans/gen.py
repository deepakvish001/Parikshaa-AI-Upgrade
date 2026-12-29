import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["gold", "asha", "ravi", "p-7", "night"][: 5 if kind != "two" else 2]
top = 10000 if kind == "large" else 99
rows, opened = [], []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.15 or not opened:
        n = rng.choice(names)
        k = rng.choice(["plain", "student", "yearly", "trial"] if kind != "own" else ["trial", "yearly"])
        rows.append(f"{k} {n} {rng.randint(1, top)}")
        if n not in opened:
            opened.append(n)
    elif x < 0.35:
        rows.append(f"setfee {rng.choice(opened)} {rng.randint(1, top)}")
    elif x < 0.42:
        rows.append(f"fee {rng.choice(opened)}")
    else:
        m = rng.choice([1, 11, 12, 13, 24, 60, rng.randint(1, 60)])
        rows.append(f"{rng.choice(['price', 'describe'])} {rng.choice(opened)} {m}")
rows.append(f"describe {rng.choice(opened)} 25" if opened else "plain gold 5")
print(q)
print("\n".join(rows))

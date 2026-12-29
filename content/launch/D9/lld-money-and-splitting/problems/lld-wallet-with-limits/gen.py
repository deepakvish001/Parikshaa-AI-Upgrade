import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = 1000000 if kind == "large" else 100
names = ["asha", "ravi", "meena", "kabir"]
rows = [f"wallet {n} {rng.randint(big // 2, big)}" for n in names]
rows += [f"daily d1 {rng.randint(big // 3, big)}", f"daily d2 {rng.randint(big // 2, big)}"]
rows += [f"times t1 {rng.randint(2, 4)}", f"guard g1 {rng.randint(big // 4, big // 2)}", f"guard g2 {big}"]
pairs = [(n, i) for n in names for i in ["d1", "d2", "t1", "g1", "g2"]]
rng.shuffle(pairs)
later = pairs[10:16]
rows += [f"limit {n} {i}" for n, i in pairs[:10]]
day = 1
while len(rows) < q - 1:
    x = rng.random()
    n = rng.choice(names)
    if rng.random() < (0.3 if len(rows) < 900 else 0.1) and day < 1000:
        day += 1
    if x < 0.27:
        rows.append(f"add {n} {day} {rng.randint(1, big // 2)}")
    elif x < 0.45:
        rows.append(f"pay {n} {day} {rng.randint(1, big // 3)}")
    elif x < (0.8 if kind == "send" else 0.68):
        other = rng.choice([m for m in names if m != n])
        rows.append(f"send {n} {day} {rng.randint(1, big // 2)} {other}")
    elif x < 0.84:
        rows.append(f"statement {n} {rng.choice([1, 2, 3, 100 if kind != 'large' else 5])}")
    elif x < 0.92:
        rows.append(f"balance {n}")
    elif x < 0.99 or not later:
        rows.append("heard " + rng.choice(["g1", "g2"]))
    else:
        rows.append("limit {} {}".format(*later.pop()))
rows.append("heard g2")
print(q)
print("\n".join(rows))

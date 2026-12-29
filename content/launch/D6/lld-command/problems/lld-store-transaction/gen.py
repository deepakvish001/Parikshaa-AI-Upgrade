import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["asha", "ravi", "box"] if kind != "wide" else ["asha", "ravi", "box", "tin", "jar", "pot"]
words = ["stamp", "seal", "post"]
top = 100000 if kind == "wide" else 20
rows = []
while len(rows) < q - 1:
    x = rng.random()
    t = rng.choice("abc")
    if x < 0.2:
        rows.append(f"put {t} {rng.choice(keys)} {rng.randint(0, top)}")
    elif x < 0.36:
        rows.append(f"take {t} {rng.choice(keys)} {rng.randint(1, max(2, top // 3))}")
    elif x < 0.5:
        bad = rng.random() < (0.35 if kind == "fail" else 0.12)
        rows.append(f"note {t} {rng.choice(words)} {'no' if bad else 'yes'}")
    elif x < 0.66:
        rows.append(f"commit {t}")
        if rng.random() < 0.6:
            rows.append(f"get {rng.choice(keys)}")
        if rng.random() < 0.8:
            rows.append(f"begin {t}")
    elif x < 0.7:
        rows.append(f"rollback {t}")
    elif x < 0.75:
        rows.append(f"begin {t}")
    elif x < 0.8:
        rows.append(f"state {t}")
    elif x < 0.92:
        rows.append(f"get {rng.choice(keys)}")
    else:
        rows.append("diary")
rows = rows[:q - 1] + ["diary"]
print(q)
print("\n".join(rows))

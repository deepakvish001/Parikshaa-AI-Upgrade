import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000000 if kind == "large" else 6
names = [f"rule{i}" for i in range(1, 60 if kind == "large" else 6)]
FIELDS = ["age", "plan", "calls", "city", "days"]
PEOPLE = ["asha", "ravi", "meena", "john", "farah", "manager"]
WORDS = ["least", "most", "is", "every", "odd"]
KINDS = ["atleast", "atmost", "equal", "multiple"]
rows = []
for t in "ab":
    rows.append(f"use {t}")
    for w, k in zip(WORDS[:4], KINDS):
        if t == "a" or rng.random() < 0.7:
            rows.append(f"op {w} {k}")


def amount(lo):
    return rng.randint(lo, top)


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        rows.append(f"use {rng.choice('ab')}")
    elif x < (0.2 if kind == "words" else 0.12):
        rows.append(f"op {rng.choice(WORDS)} {rng.choice(KINDS)}")
    elif x < 0.45:
        conds = []
        for _ in range(rng.choice([0, 1, 1, 2, 2, 3]) if kind != "deep" else rng.randint(2, 5)):
            w = rng.choice(WORDS[:4]) if rng.random() < 0.95 else rng.choice(WORDS)
            conds.append(f"{rng.choice(FIELDS)} {w} {amount(1)}")
        rows.append(" ".join(["load", rng.choice(names), str(rng.randint(1, 3 if kind != "large" else 30)), rng.choice(PEOPLE)] + conds))
    else:
        got = rng.sample(FIELDS, rng.randint(0, 5) if kind != "deep" else rng.randint(3, 5))
        rows.append(" ".join(["ask"] + [f"{f} {amount(0)}" for f in got]))
rows.append("ask age 1 plan 1 calls 1")
print(len(rows))
print("\n".join(rows))

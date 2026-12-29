import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["mina", "ravi", "asha", "john", "omar"]
if kind == "large":
    names += [f"s{i}" for i in range(25)]
texts = ["a", "b", "c", "rain", "7", "12", "007", "x9"]


def ques():
    k = rng.choice(["choice", "choice", "range", "essay"])
    if k == "choice":
        return f"choice {rng.choice('abc')} {rng.randint(1, 5)} {rng.randint(0, 3)}"
    if k == "range":
        low = rng.randint(0, 9)
        return f"range {low} {low + rng.randint(0, 9)} {rng.randint(1, 5)}"
    return f"essay {rng.randint(1, 5)}"


rows, ids = [], []


def setup():
    for s in ["maths", "words", "logic"][: rng.randint(2, 3)]:
        rows.append(f"section {s} {rng.randint(3, 15)}")
        for _ in range(rng.randint(1, 3) if kind != "large" else 8):
            i = f"q{len(ids) + 1}"
            ids.append(i)
            rows.append(f"add {s} {i} {ques()}")


setup()
if kind == "two":
    rows.append("exam other")
    setup()
while len(rows) < q:
    x = rng.random()
    if x < 0.02:
        rows.append(f"exam {rng.choice(['main', 'other'])}" if kind == "two" else f"section late {rng.randint(1, 9)}")
    elif x < 0.03:
        rows.append(f"add maths {rng.choice(ids + ['extra'])} {ques()}")
    elif x < 0.15:
        rows.append(f"pass {rng.choice([1, 2, 3, 5, 10] if kind != 'long' else [5, 10, 20, 30])}")
    elif x < 0.25:
        rows.append(f"start {rng.choice(names)}")
    elif x < 0.6:
        rows.append(f"answer {rng.choice(names)} {rng.choice(ids)} {rng.choice(texts)}")
    elif x < 0.68:
        rows.append(f"next {rng.choice(names)}")
    elif x < 0.73:
        rows.append(f"replace {rng.choice(ids)} {ques()}")
    elif x < 0.83:
        rows.append(f"where {rng.choice(names)}")
    elif x < 0.93:
        rows.append(f"report {rng.choice(names)}")
    else:
        rows.append("ranking")
rows = rows[: q - 2] + ["pass 100", "ranking"]
print(len(rows))
print("\n".join(rows))

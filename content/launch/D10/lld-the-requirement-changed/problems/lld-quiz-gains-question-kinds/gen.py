import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
students = ["asha", "ravi", "meena", "kabir", "zoya"]
if big:
    students = ["s%d" % i for i in range(1, 31)]
ids = ["q%d" % i for i in range(1, 6 if not big else 26)]
def sub(lo, hi):
    return "".join(rng.sample("abcdef", rng.randint(lo, hi)))
def question():
    x = rng.random()
    m = rng.randint(1, 20 if big else 8)
    if x < 0.2:
        return f"one {m} {rng.choice('abc')}"
    if x < 0.35:
        lo = rng.randint(0, 12)
        return f"number {m} {lo} {lo + rng.randint(0, 6)}"
    if x < (0.55 if kind == "own" else 0.8):
        return f"many {m} {sub(2, 5)}"
    return f"length {m} {rng.randint(1, 3)}"
def text():
    x = rng.random()
    if x < 0.2:
        return str(rng.randint(0, 20))
    if x < 0.45:
        return rng.choice("abc")
    if x < 0.55:
        c = rng.choice("abcd")
        return c + c
    return sub(1, 3)
rows = []
def fill():
    for i in ids[:4]:
        rows.append(f"add {i} {rng.randint(0, 5)} {question()}")
fill()
while len(rows) < q - 2:
    x = rng.random()
    s, i = rng.choice(students), rng.choice(ids)
    if x < 0.02 and len(rows) + 6 < q:
        rows.append("new")
        if rng.random() < 0.7:
            fill()
    elif x < 0.08:
        rows.append(f"add {i} {rng.randint(0, 5)} {question()}")
    elif x < 0.16:
        rows.append(f"replace {i} {question()}")
    elif x < 0.6:
        rows.append(f"answer {s} {i} {text()}")
    elif x < 0.68:
        rows.append(f"clear {s} {i}")
    elif x < 0.85:
        rows.append(f"score {s}")
    else:
        rows.append("ranking")
rows.append(f"score {students[0]}")
rows.append("ranking")
print(len(rows))
print("\n".join(rows))

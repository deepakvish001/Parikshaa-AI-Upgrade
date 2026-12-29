import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
count = top = 0


def bank():
    global count, top
    big = kind == "large"
    count, top = (rng.randint(5, 8), rng.randint(30, 60)) if big else (rng.randint(2, 4), rng.randint(4, 12))
    rows.append(f"bank {count} {top}")


def rule():
    names = {"own": ["nearest", "busy"], "last": ["last"], "turns": ["turns", "turns", "busy"], "fixed": ["fixed"]}
    r = rng.choice(names.get(kind, ["nearest", "busy", "turns", "last", "fixed"]))
    rows.append(f"rule fixed {rng.randint(0, count + 1)}" if r == "fixed" else f"rule {r}")


bank()
rule()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.01:
        bank()
    elif x < (0.13 if kind == "fixed" else 0.07):
        rule()
    elif x < 0.55:
        rows.append(f"call {rng.randint(0, top + 1 if rng.random() < 0.2 else top)}")
    elif x < 0.75:
        rows.append(f"tick {rng.randint(1, 30 if kind == 'large' else 3)}")
    elif x < 0.82:
        rows.append(f"out {rng.randint(1, count + (rng.random() < 0.1))}")
    elif x < 0.9:
        rows.append(f"back {rng.randint(1, count + (rng.random() < 0.1))}")
    else:
        rows.append("show")
rows.append("show")
print(q)
print("\n".join(rows))

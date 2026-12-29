import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
stuff = ["beans", "milk", "sugar", "water", "cocoa", "ginger"][: 6 if kind == "large" else 4]
plain = ["latte", "mocha", "chai", "filter"]
rows, known = [], []


def new():
    cap = rng.randint(200, 1000) if kind == "large" else rng.randint(12, 40)
    rows.append(f"new {cap} {rng.randint(1, max(1, cap // 2))}")
    known.clear()
    return cap


cap = new()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.01:
        cap = new()
    elif not known or x < 0.06:
        name, k = rng.choice(plain), rng.randint(1, min(4, len(stuff)))
        most = 40 if kind == "large" else 6
        rows.append(f"drink {name} {k} " + " ".join(f"{s} {rng.randint(1, most)}" for s in rng.sample(stuff, k)))
        known.append(name)
    elif x < (0.2 if kind == "extra" else 0.12):
        base = rng.choice(known)
        if base.count("-") >= 3:
            continue
        if rng.random() < 0.6:
            s = rng.choice(stuff)
            rows.append(f"extra {base} {s} {rng.randint(1, 5)}")
            known.append(f"{base}-{s}")
        else:
            rows.append(f"double {base}")
            known.append(f"double-{base}")
    elif x < 0.42:
        rows.append(f"refill {rng.choice(stuff)} {rng.randint(1, cap)}")
    elif x < 0.5:
        rows.append(f"left {rng.choice(stuff)}")
    elif x < 0.53:
        rows.append("menu")
    else:
        d = rng.choice(known) if rng.random() < 0.96 else "soup"
        rows.append(f"{rng.choice(['make', 'make', 'make', 'make', 'cups', 'missing'])} {d}")
rows.append("menu")
print(q)
print("\n".join(rows))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
slots = ["a", "b", "c", "d", "e", "f"]
names = ["x", "y", "z"]
size = {}
rows = []
def value():
    if kind == "large":
        return rng.randint(0, 20)
    return rng.choice([0, 0, 1, 1, 2, 3, 7])
def leaf(s):
    if rng.random() < (0.35 if kind == "plain" else 0.55):
        rows.append(f"num {s} {value()}")
    else:
        rows.append(f"var {s} {rng.choice(names)}")
    size[s] = 1
def ask():
    s = max(rng.sample(sorted(size), min(3, len(size))), key=lambda t: size[t])
    return rng.choice([f"show {s}", f"simplify {s}", f"simplify {s}", f"replace {s} {rng.choice(names)} {rng.choice(sorted(size))}", f"raise {s} {rng.randint(1, 5)}", f"try {s} {rng.choice(names)} {value()}"])
leaf("a")
leaf("b")
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.17:
        leaf(rng.choice(slots))
    elif x < 0.6:
        l, r = rng.choice(sorted(size)), rng.choice(sorted(size))
        if size[l] + size[r] <= 10:
            s = rng.choice(slots)
            rows.append(f"{rng.choice(['add', 'mul'])} {s} {l} {r}")
            size[s] = size[l] + size[r]
    else:
        rows.append(ask())
rows.append(ask())
print(q)
print("\n".join(rows))

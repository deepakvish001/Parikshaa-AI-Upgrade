import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
places = ["chowk", "station", "gate-4"][: 1 if kind == "single" else 3]
top = {"single": 5, "mix": 6, "ones": 2, "long": 60, "hand": 9}[kind]


def fresh(name):
    return f"new {name} {rng.randint(1, top)} {rng.randint(1, top)} {rng.randint(1, top)}"


rows = [fresh(p) for p in places][: max(1, q - 1)]
have = [r.split()[1] for r in rows]
jumps = 0.35 if kind == "hand" else 0.12
while len(rows) < q - 1:
    x = rng.random()
    p = rng.choice(have)
    if x < 0.02:
        rows.append(fresh(p))
    elif x < 0.02 + jumps:
        rows.append(f"jump {p} {rng.choice(['RED', 'GREEN', 'YELLOW'])}")
    elif x < 0.6:
        rows.append(f"tick {p} {rng.randint(1, 100 if kind == 'long' else 4)}")
    else:
        rows.append("show " + p)
rows.append("show " + rng.choice(have))
print(q)
print("\n".join(rows))
